import { PROFILES } from "@/data/profiles";
import type { PersonKey, Profile, ScheduleDay, WeekDay } from "@/lib/types";

/**
 * Source of truth for workout days. Each Profile carries `workoutWdays` so
 * Gio and Zefyra can have completely independent training schedules.
 */
export function isWorkoutDay(day: ScheduleDay, profile: Profile): boolean {
	return profile.workoutWdays.includes(day.wday);
}

export function isWorkoutWday(wday: WeekDay, profile: Profile): boolean {
	return profile.workoutWdays.includes(wday);
}

/** Convenience for callers that already know the person key. */
export function isWorkoutDayFor(day: ScheduleDay, person: PersonKey): boolean {
	return isWorkoutDay(day, PROFILES[person]);
}

/**
 * Does ANY person work out on this day? Useful for the "Day Selector" dot
 * when no specific person is in scope (rare — DayNavigator now passes profile).
 */
export function isWorkoutDayForAnyone(day: ScheduleDay): boolean {
	return isWorkoutDayFor(day, "gio") || isWorkoutDayFor(day, "zefyra");
}

/** Count workouts in the cycle for one person. */
export function countWorkoutDays(
	schedule: ScheduleDay[],
	profile: Profile,
): number {
	return schedule.reduce((n, d) => n + (isWorkoutDay(d, profile) ? 1 : 0), 0);
}
