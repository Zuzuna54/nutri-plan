"use client";

import { useMemo } from "react";
import { BottomNav } from "@/components/dashboard/BottomNav";
import { DailyMacroSummary } from "@/components/dashboard/DailyMacroSummary";
import { DailyTimeline } from "@/components/dashboard/DailyTimeline";
import { DayNavigator } from "@/components/dashboard/DayNavigator";
import { Header } from "@/components/dashboard/Header";
import { MealList } from "@/components/dashboard/MealList";
import { ProfileStrip } from "@/components/dashboard/ProfileStrip";
import { SupplementsAccordion } from "@/components/dashboard/SupplementsAccordion";
import { PROFILES } from "@/data/profiles";
import { SCHEDULE } from "@/data/schedule";
import { usePersistedState } from "@/hooks/usePersistedState";
import { buildMealMap, sumDailyMacros } from "@/lib/calc";
import type { PersonKey } from "@/lib/types";

export default function DashboardPage() {
	const [person, setPerson] = usePersistedState<PersonKey>("person", "gio");
	const [day, setDay] = usePersistedState<number>("day", 1);
	const [expanded, setExpanded] = usePersistedState<string>("expanded", "");

	const profile = PROFILES[person];
	const scheduleDay = SCHEDULE[Math.min(Math.max(day, 1), 14) - 1];
	const mealMap = useMemo(() => buildMealMap(scheduleDay), [scheduleDay]);
	const totals = useMemo(
		() => sumDailyMacros(mealMap, person),
		[mealMap, person],
	);

	// accent switches with person via CSS var
	const accentStyle = {
		"--accent": profile.accent,
		"--accent-dim": profile.accentDim,
	} as React.CSSProperties;

	return (
		<div style={accentStyle} className="min-h-screen pb-24 sm:pb-10">
			<Header person={person} onPersonChange={setPerson} />
			<main className="mx-auto max-w-2xl">
				<ProfileStrip profile={profile} />
				<DayNavigator day={day} profile={profile} onChange={setDay} />
				<DailyTimeline mealMap={mealMap} day={scheduleDay} profile={profile} />
				<DailyMacroSummary totals={totals} profile={profile} />
				<MealList
					mealMap={mealMap}
					person={person}
					expanded={expanded}
					onExpandedChange={setExpanded}
				/>
				<SupplementsAccordion day={scheduleDay} profile={profile} />
				<footer className="px-4 pb-8 pt-6 text-[11px] leading-relaxed text-muted-2 sm:px-6">
					<p>
						Macro values are estimates based on typical ingredient composition.
						Adjust portions to match your actual deficit and training load. Ages
						approximate. Consult a professional before starting any supplement
						stack.
					</p>
				</footer>
			</main>
			<BottomNav />
		</div>
	);
}
