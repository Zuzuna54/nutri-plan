import { GROCERIES, GROCERY_BY_ID } from "@/data/groceries";
import { MEALS } from "@/data/meals";
import { SCHEDULE } from "@/data/schedule";
import { formatAggregatedQty } from "@/lib/format";
import type {
	AggregatedGrocery,
	GroceryCategory,
	PersonKey,
	StructuredIngredient,
	Unit,
} from "@/lib/types";

type IngredientHit = {
	ingredient: StructuredIngredient;
	mealCode: string;
	person: PersonKey;
};

/**
 * Iterate ingredients across a slice of the cycle, for both people.
 * `startDay` is 1-indexed; `days` is the count to scan.
 */
function iterateCycleIngredients(
	startDay = 1,
	days = SCHEDULE.length,
): IngredientHit[] {
	const out: IngredientHit[] = [];
	for (let offset = 0; offset < days; offset++) {
		const dayIdx = (startDay - 1 + offset) % SCHEDULE.length;
		const day = SCHEDULE[dayIdx];
		for (const code of [day.b, day.l, day.d, day.s]) {
			const meal = MEALS[code];
			if (!meal) continue;
			for (const person of ["gio", "zefyra"] as const) {
				for (const ing of meal.ingredients[person]) {
					if (ing.skipGrocery) continue;
					out.push({ ingredient: ing, mealCode: code, person });
				}
			}
		}
	}
	return out;
}

/**
 * Generic aggregator: sum each grocery item across an arbitrary day range,
 * for BOTH people. Used by both the full-cycle and per-week views.
 */
export function aggregateGroceriesForRange(
	startDay: number,
	days: number,
): AggregatedGrocery[] {
	const buckets = new Map<
		string,
		{ total: number; meals: Set<string>; mealCount: number; unit: Unit }
	>();

	for (const { ingredient, mealCode } of iterateCycleIngredients(
		startDay,
		days,
	)) {
		const cat = GROCERY_BY_ID[ingredient.groceryId];
		if (!cat) {
			if (typeof console !== "undefined") {
				console.warn(
					`Unknown groceryId: ${ingredient.groceryId} in meal ${mealCode}`,
				);
			}
			continue;
		}
		let bucket = buckets.get(ingredient.groceryId);
		if (!bucket) {
			bucket = {
				total: 0,
				meals: new Set(),
				mealCount: 0,
				unit: cat.unit as Unit,
			};
			buckets.set(ingredient.groceryId, bucket);
		}
		if (ingredient.unit === cat.unit) {
			bucket.total += ingredient.qty;
		}
		bucket.meals.add(mealCode);
		bucket.mealCount += 1;
	}

	const result: AggregatedGrocery[] = [];
	for (const [id, b] of buckets.entries()) {
		const cat = GROCERY_BY_ID[id];
		result.push({
			id,
			name: cat.name,
			unit: b.unit,
			total: Math.round(b.total * 100) / 100,
			displayQty: formatAggregatedQty(Math.round(b.total * 100) / 100, b.unit),
			usedInMeals: Array.from(b.meals).sort(),
			mealCount: b.mealCount,
		});
	}
	return result;
}

/** Full 14-day cycle aggregation (both people). */
export function aggregateWeeklyGroceries(): AggregatedGrocery[] {
	return aggregateGroceriesForRange(1, SCHEDULE.length);
}

/** Aggregate for a single 7-day week. weekNum: 1 = days 1–7, 2 = days 8–14. */
export function aggregateGroceriesForWeek(weekNum: 1 | 2): AggregatedGrocery[] {
	const startDay = weekNum === 1 ? 1 : 8;
	return aggregateGroceriesForRange(startDay, 7);
}

/** Group aggregated totals by their original catalog category, preserving catalog order. */
export function groupAggregatedByCategory(
	aggregated: AggregatedGrocery[],
): Array<{ category: GroceryCategory; items: AggregatedGrocery[] }> {
	const byId = new Map(aggregated.map((a) => [a.id, a]));
	return GROCERIES.map((cat) => ({
		category: cat,
		items: cat.items
			.map((it) => byId.get(it.id))
			.filter((x): x is AggregatedGrocery => Boolean(x)),
	})).filter((g) => g.items.length > 0);
}
