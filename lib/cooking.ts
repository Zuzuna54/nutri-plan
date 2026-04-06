import { formatHour, MEAL_EVENT_BY_KEY } from "@/lib/protocol";
import type { Meal, MealType } from "@/lib/types";

const PLATING_BUFFER_MIN = 5; // minutes between finishing cook and sitting down to eat

/**
 * Given a meal type and the meal, return the clock time to start cooking.
 * Meals with 0 prep+cook return the meal time itself (no prep needed).
 */
export function startCookingAt(
	type: MealType,
	meal: Meal,
): {
	startHour: number;
	startLabel: string;
	eatLabel: string;
	totalMin: number;
	requiresCooking: boolean;
} {
	const event = MEAL_EVENT_BY_KEY[type];
	const totalMin = meal.prepTime + meal.cookTime;
	const requiresCooking = totalMin > 0;
	const startHour =
		event.hour - (totalMin + (requiresCooking ? PLATING_BUFFER_MIN : 0)) / 60;
	return {
		startHour,
		startLabel: formatHour(startHour),
		eatLabel: formatHour(event.hour),
		totalMin,
		requiresCooking,
	};
}
