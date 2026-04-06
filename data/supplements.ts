import type { Supplement } from "@/lib/types";

/**
 * Daily supplement stack. Each item has:
 *  - `dose` — structured for shopping list aggregation
 *  - `doseLabel` — pretty display label
 *  - `anchor` — when in the day (resolved at render time from MEAL_EVENTS)
 */
export const SUPPLEMENTS: Supplement[] = [
	{
		id: "electrolytes",
		name: "Electrolytes",
		dose: { unit: "sachet", perUse: { gio: 1, zefyra: 1 } },
		doseLabel: "1 sachet",
		anchor: { type: "fasting", hour: 7 },
		reason: "Hydration during fasting window — does not break the fast",
	},
	{
		id: "omega3",
		name: "Omega-3 (fish oil)",
		dose: { unit: "capsule", perUse: { gio: 2, zefyra: 2 } },
		doseLabel: "2 capsules",
		anchor: { type: "meal", meal: "breakfast" },
		reason: "Fat-soluble — must be taken with a meal containing fat",
	},
	{
		id: "multivit",
		name: "Multivitamin",
		dose: { unit: "tablet", perUse: { gio: 1, zefyra: 1 } },
		doseLabel: "1 tablet",
		anchor: { type: "meal", meal: "breakfast" },
		reason: "With food to avoid nausea",
	},
	{
		id: "vitd3",
		name: "Vitamin D3",
		dose: { unit: "tablet", perUse: { gio: 1, zefyra: 1 } },
		doseLabel: "1 tablet (2000 IU)",
		anchor: { type: "meal", meal: "breakfast" },
		reason:
			"Fat-soluble — pair with breakfast fats (yogurt, avocado, nut butter)",
	},
	{
		id: "creatine",
		name: "Creatine monohydrate",
		dose: { unit: "g", perUse: { gio: 5, zefyra: 5 } },
		doseLabel: "5 g",
		anchor: { type: "meal", meal: "breakfast" },
		reason: "Consistency > timing — easiest to remember at first meal",
	},
	{
		id: "iron",
		name: "Iron",
		dose: { unit: "tablet", perUse: { gio: 1, zefyra: 1 } },
		doseLabel: "1 tablet",
		anchor: { type: "meal", meal: "lunch" },
		reason: "Separate from calcium-rich breakfast by 2h+ for absorption",
	},
	{
		id: "whey",
		name: "Whey protein",
		dose: { unit: "scoop", perUse: { gio: 1, zefyra: 0.75 } },
		doseLabel: "1 scoop (Gio) / 0.75 scoop (Zefyra)",
		anchor: { type: "post-workout" },
		workoutDayOnly: true,
		reason: "Post-workout protein — counts toward daily total",
	},
];
