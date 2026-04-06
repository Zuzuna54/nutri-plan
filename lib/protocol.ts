import type { MealType } from "@/lib/types";

// 14:10 Intermittent Fasting — eat 8:30 → 18:30, fast 18:30 → 08:30.
export const PROTOCOL = {
	ratio: "14:10",
	label: "14:10 IF",
	eatStart: 8.5, // 08:30
	eatEnd: 18.5, // 18:30
} as const;

export type MealEvent = {
	key: MealType;
	label: string;
	hour: number; // decimal (13.5 = 13:30)
};

// Meal clock times within the eat window.
export const MEAL_EVENTS: MealEvent[] = [
	{ key: "breakfast", label: "Break-fast", hour: 8.5 }, // 08:30
	{ key: "lunch", label: "Lunch", hour: 12.5 }, // 12:30
	{ key: "snack", label: "Snack", hour: 15.5 }, // 15:30
	{ key: "dinner", label: "Dinner", hour: 17.5 }, // 17:30 (eat finished by 18:30)
];

export const MEAL_EVENT_BY_KEY: Record<MealType, MealEvent> =
	MEAL_EVENTS.reduce(
		(acc, e) => {
			acc[e.key] = e;
			return acc;
		},
		{} as Record<MealType, MealEvent>,
	);

/** Format a decimal hour as HH:MM. 8.5 → "08:30". */
export function formatHour(h: number): string {
	const hh = Math.floor(h);
	const mm = Math.round((h - hh) * 60);
	return `${hh.toString().padStart(2, "0")}:${mm.toString().padStart(2, "0")}`;
}
