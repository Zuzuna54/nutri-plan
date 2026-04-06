import { PROFILES } from "@/data/profiles";
import { SCHEDULE } from "@/data/schedule";
import { SUPPLEMENTS } from "@/data/supplements";
import { MEAL_EVENT_BY_KEY } from "@/lib/protocol";
import type {
	PersonKey,
	Profile,
	ResolvedSupplement,
	ScheduleDay,
	Supplement,
	SupplementUsage,
} from "@/lib/types";
import { isWorkoutDay } from "@/lib/workout";

/** Pretty label for the resolved hour anchor (used in tooltips and lists). */
function describeAnchor(s: Supplement): string {
	switch (s.anchor.type) {
		case "meal":
			return `with ${s.anchor.meal}`;
		case "fasting":
			return "fasting window";
		case "post-workout":
			return "post-workout";
		case "anytime":
			return "anytime";
	}
}

/**
 * Resolve every supplement against a specific day FOR A SPECIFIC PERSON.
 * Workout-only supplements (e.g. whey) are filtered using the person's own
 * workout schedule, not a shared `day.workout` flag.
 */
export function resolveSupplementsForDay(
	day: ScheduleDay,
	profile: Profile,
): ResolvedSupplement[] {
	const out: ResolvedSupplement[] = [];

	for (const s of SUPPLEMENTS) {
		if (s.workoutDayOnly && !isWorkoutDay(day, profile)) continue;

		let hour: number;
		switch (s.anchor.type) {
			case "meal":
				hour = MEAL_EVENT_BY_KEY[s.anchor.meal].hour;
				break;
			case "fasting":
				hour = s.anchor.hour;
				break;
			case "post-workout":
				// Post-workout sits at the snack slot by default (S4 fits here)
				hour = MEAL_EVENT_BY_KEY.snack.hour;
				break;
			case "anytime":
				hour = s.anchor.hour;
				break;
		}

		out.push({
			...s,
			hour,
			context: describeAnchor(s),
		});
	}

	return out.sort((a, b) => a.hour - b.hour);
}

/**
 * Compute the total quantity of a single supplement needed across N days for
 * BOTH people. Workout-only supplements use each person's own workout schedule
 * (Gio 5×/week, Zefyra 4×/week), so the totals are mathematically correct.
 */
export function computeSupplementUsage(
	s: Supplement,
	days: number,
): SupplementUsage {
	let usesGio = 0;
	let usesZefyra = 0;
	for (let dayIdx = 0; dayIdx < days; dayIdx++) {
		const day = SCHEDULE[dayIdx % SCHEDULE.length];
		const gioCounts = !s.workoutDayOnly || isWorkoutDay(day, PROFILES.gio);
		const zefyraCounts =
			!s.workoutDayOnly || isWorkoutDay(day, PROFILES.zefyra);
		if (gioCounts) usesGio += 1;
		if (zefyraCounts) usesZefyra += 1;
	}
	const total = usesGio * s.dose.perUse.gio + usesZefyra * s.dose.perUse.zefyra;
	// Round to 1 decimal so half-scoops show cleanly
	const rounded = Math.round(total * 10) / 10;

	let contextLabel: string;
	if (s.workoutDayOnly) contextLabel = "workout days only";
	else if (s.anchor.type === "fasting") contextLabel = "daily · fasting";
	else if (s.anchor.type === "meal")
		contextLabel = `daily · with ${s.anchor.meal}`;
	else contextLabel = "daily";

	return {
		id: s.id,
		name: s.name,
		unit: s.dose.unit,
		total: rounded,
		doseLabel: s.doseLabel,
		uses: usesGio + usesZefyra,
		contextLabel,
	};
}

/** Compute supplement usage for the entire 14-day cycle for both people. */
export function computeAllSupplementsForCycle(
	days: number = 14,
): SupplementUsage[] {
	return SUPPLEMENTS.map((s) => computeSupplementUsage(s, days));
}

/** Per-person usage breakdown for tooltip / detail rendering. */
export function computeSupplementPerPerson(
	s: Supplement,
	days: number,
): Record<PersonKey, number> {
	let g = 0;
	let z = 0;
	for (let dayIdx = 0; dayIdx < days; dayIdx++) {
		const day = SCHEDULE[dayIdx % SCHEDULE.length];
		if (!s.workoutDayOnly || isWorkoutDay(day, PROFILES.gio)) {
			g += s.dose.perUse.gio;
		}
		if (!s.workoutDayOnly || isWorkoutDay(day, PROFILES.zefyra)) {
			z += s.dose.perUse.zefyra;
		}
	}
	return { gio: Math.round(g * 10) / 10, zefyra: Math.round(z * 10) / 10 };
}

/**
 * Group resolved supplements by their hour — useful for the timeline column,
 * which stacks all same-hour supplements at one position to avoid overlap.
 */
export function groupSupplementsByHour(
	resolved: ResolvedSupplement[],
): Array<{ hour: number; items: ResolvedSupplement[] }> {
	const map = new Map<number, ResolvedSupplement[]>();
	for (const s of resolved) {
		const arr = map.get(s.hour) ?? [];
		arr.push(s);
		map.set(s.hour, arr);
	}
	return Array.from(map.entries())
		.sort((a, b) => a[0] - b[0])
		.map(([hour, items]) => ({ hour, items }));
}
