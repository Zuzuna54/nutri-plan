import { MEALS } from "@/data/meals";
import type { Macros, MealMap, PersonKey, ScheduleDay } from "@/lib/types";

export function buildMealMap(day: ScheduleDay): MealMap {
	return {
		breakfast: MEALS[day.b],
		lunch: MEALS[day.l],
		dinner: MEALS[day.d],
		snack: MEALS[day.s],
	};
}

export function sumDailyMacros(mealMap: MealMap, person: PersonKey): Macros {
	const meals = [
		mealMap.breakfast,
		mealMap.lunch,
		mealMap.dinner,
		mealMap.snack,
	];
	return meals.reduce<Macros>(
		(acc, m) => {
			const mc = m.macros[person];
			return {
				cal: acc.cal + mc.cal,
				P: acc.P + mc.P,
				C: acc.C + mc.C,
				F: acc.F + mc.F,
			};
		},
		{ cal: 0, P: 0, C: 0, F: 0 },
	);
}

export function calPct(consumed: number, target: number): number {
	if (target <= 0) return 0;
	return Math.min(100, Math.round((consumed / target) * 100));
}

export function pct(value: number, target: number): number {
	if (target <= 0) return 0;
	return Math.min(100, Math.round((value / target) * 100));
}
