import { GROCERY_BY_ID } from "@/data/groceries";
import { MEALS } from "@/data/meals";
import { SCHEDULE } from "@/data/schedule";
import { startCookingAt } from "@/lib/cooking";
import { formatAggregatedQty } from "@/lib/format";
import { MEAL_EVENT_BY_KEY } from "@/lib/protocol";
import type {
	BatchPrepItem,
	Meal,
	MealType,
	ScheduleDay,
	Unit,
} from "@/lib/types";

// ─── Free-text batch tasks (legacy `prepAhead` field) ────────────────────────

export type BatchTask = {
	id: string;
	task: string;
	mealCodes: string[];
	source: "prepAhead";
};

/** Free-text prep notes from each meal's `prepAhead` field for the next N days. */
export function deriveBatchTasks(
	currentDay: number,
	days: number = 14,
): BatchTask[] {
	const tasks = new Map<string, BatchTask>();
	for (let offset = 0; offset < days; offset++) {
		const dayNum = ((currentDay - 1 + offset) % 14) + 1;
		const sched = SCHEDULE[dayNum - 1];
		for (const code of [sched.b, sched.l, sched.d, sched.s]) {
			const meal = MEALS[code];
			if (!meal?.prepAhead) continue;
			for (const step of meal.prepAhead) {
				const existing = tasks.get(step);
				if (existing) {
					if (!existing.mealCodes.includes(code)) existing.mealCodes.push(code);
				} else {
					tasks.set(step, {
						id: `batch-${tasks.size}`,
						task: step,
						mealCodes: [code],
						source: "prepAhead",
					});
				}
			}
		}
	}
	return Array.from(tasks.values());
}

// ─── Structured batch prep (auto-derived from skipGrocery flags) ────────────

/**
 * Scan a single week's meals for ingredients flagged `skipGrocery: true`
 * (i.e. "from batch prep") and group them by groceryId. Returns the actual
 * grams/scoops/etc the batch must produce, summed for both people.
 */
export function deriveBatchPrepItems(weekNum: 1 | 2): BatchPrepItem[] {
	const startDay = weekNum === 1 ? 1 : 8;
	const days = SCHEDULE.slice(startDay - 1, startDay - 1 + 7);

	const buckets = new Map<
		string,
		{
			gio: number;
			zefyra: number;
			meals: Map<string, { gio: number; zefyra: number }>;
			unit: Unit;
		}
	>();

	for (const day of days) {
		for (const code of [day.b, day.l, day.d, day.s]) {
			const meal = MEALS[code];
			if (!meal) continue;
			for (const person of ["gio", "zefyra"] as const) {
				for (const ing of meal.ingredients[person]) {
					if (!ing.skipGrocery) continue;
					const cat = GROCERY_BY_ID[ing.groceryId];
					if (!cat) continue;
					let bucket = buckets.get(ing.groceryId);
					if (!bucket) {
						bucket = {
							gio: 0,
							zefyra: 0,
							meals: new Map(),
							unit: cat.unit as Unit,
						};
						buckets.set(ing.groceryId, bucket);
					}
					bucket[person] += ing.qty;

					// Track per-meal contribution
					const mealEntry = bucket.meals.get(code) ?? { gio: 0, zefyra: 0 };
					mealEntry[person] += ing.qty;
					bucket.meals.set(code, mealEntry);
				}
			}
		}
	}

	const result: BatchPrepItem[] = [];
	for (const [groceryId, b] of buckets.entries()) {
		const cat = GROCERY_BY_ID[groceryId];
		const totalCombined = Math.round((b.gio + b.zefyra) * 100) / 100;
		const totalGio = Math.round(b.gio * 100) / 100;
		const totalZefyra = Math.round(b.zefyra * 100) / 100;
		const consumedBy = Array.from(b.meals.entries())
			.map(([mealCode, qty]) => {
				const meal = MEALS[mealCode];
				return {
					mealCode,
					mealName: meal?.name ?? mealCode,
					emoji: meal?.emoji ?? "🍽️",
					gio: Math.round(qty.gio * 100) / 100,
					zefyra: Math.round(qty.zefyra * 100) / 100,
				};
			})
			.sort((a, b) => a.mealCode.localeCompare(b.mealCode));

		result.push({
			id: `w${weekNum}-${groceryId}`,
			groceryId,
			groceryName: cat.name,
			unit: b.unit,
			totalGio,
			totalZefyra,
			totalCombined,
			displayCombined: formatAggregatedQty(totalCombined, b.unit),
			displayGio: formatAggregatedQty(totalGio, b.unit),
			displayZefyra: formatAggregatedQty(totalZefyra, b.unit),
			consumedBy,
		});
	}
	return result.sort((a, b) => a.groceryName.localeCompare(b.groceryName));
}

// ─── Cook schedule ──────────────────────────────────────────────────────────

export type DayCookSlot = {
	day: number;
	wday: string;
	mealCode: string;
	mealName: string;
	mealType: MealType;
	emoji: string;
	startHour: number;
	startLabel: string;
	eatLabel: string;
	totalMin: number;
};

export function getDayCookSlots(
	day: ScheduleDay,
	opts: { activeOnly?: boolean } = {},
): DayCookSlot[] {
	const types: Array<{ type: MealType; code: string }> = [
		{ type: "breakfast", code: day.b },
		{ type: "lunch", code: day.l },
		{ type: "snack", code: day.s },
		{ type: "dinner", code: day.d },
	];
	const slots: DayCookSlot[] = [];
	for (const { type, code } of types) {
		const meal: Meal | undefined = MEALS[code];
		if (!meal) continue;
		const cook = startCookingAt(type, meal);
		if (!cook.requiresCooking) continue;
		// activeOnly = require actual heat (cookTime > 0), filtering out assembly meals
		if (opts.activeOnly && meal.cookTime === 0) continue;
		slots.push({
			day: day.day,
			wday: day.wday,
			mealCode: code,
			mealName: meal.name,
			mealType: type,
			emoji: meal.emoji,
			startHour: cook.startHour,
			startLabel: cook.startLabel,
			eatLabel: MEAL_EVENT_BY_KEY[type].hour.toString(),
			totalMin: cook.totalMin,
		});
	}
	return slots.sort((a, b) => a.startHour - b.startHour);
}

export type WeekCookDay = {
	dayNum: number;
	wday: string;
	batch: boolean;
	slots: DayCookSlot[];
	totalMin: number;
};

export type WeekCookPlan = {
	weekNum: 1 | 2;
	days: WeekCookDay[];
	totalCookMin: number;
	totalMealsToCook: number;
};

/** Full cook plan for one of the two weeks (active heat only — no assembly). */
export function getWeekCookPlan(weekNum: 1 | 2): WeekCookPlan {
	const startDay = weekNum === 1 ? 1 : 8;
	const days: WeekCookDay[] = [];
	let totalCookMin = 0;
	let totalMealsToCook = 0;
	for (let i = 0; i < 7; i++) {
		const sched = SCHEDULE[startDay - 1 + i];
		const slots = getDayCookSlots(sched, { activeOnly: true });
		const dayMin = slots.reduce((s, x) => s + x.totalMin, 0);
		days.push({
			dayNum: sched.day,
			wday: sched.wday,
			batch: sched.batch,
			slots,
			totalMin: dayMin,
		});
		totalCookMin += dayMin;
		totalMealsToCook += slots.length;
	}
	return { weekNum, days, totalCookMin, totalMealsToCook };
}

/** Active cook minutes across N upcoming days (used in dashboard headers). */
export function estimateWeeklyCookMinutes(
	currentDay: number,
	days: number = 14,
): number {
	let total = 0;
	for (let offset = 0; offset < days; offset++) {
		const dayNum = ((currentDay - 1 + offset) % 14) + 1;
		const slots = getDayCookSlots(SCHEDULE[dayNum - 1]);
		for (const s of slots) total += s.totalMin;
	}
	return total;
}

// ─── Per-meal detail helpers ────────────────────────────────────────────────

/** Quick lookup for the rationing of one meal — used by /prep recipe rendering. */
export function getMealRationing(code: string): {
	meal: Meal;
	gio: {
		ingredients: Meal["ingredients"]["gio"];
		macros: Meal["macros"]["gio"];
	};
	zefyra: {
		ingredients: Meal["ingredients"]["zefyra"];
		macros: Meal["macros"]["zefyra"];
	};
} | null {
	const meal = MEALS[code];
	if (!meal) return null;
	return {
		meal,
		gio: { ingredients: meal.ingredients.gio, macros: meal.macros.gio },
		zefyra: {
			ingredients: meal.ingredients.zefyra,
			macros: meal.macros.zefyra,
		},
	};
}
