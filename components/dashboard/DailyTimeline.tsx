"use client";

import { ChefHat, Pill, Utensils } from "lucide-react";
import { startCookingAt } from "@/lib/cooking";
import { formatHour, MEAL_EVENTS, PROTOCOL } from "@/lib/protocol";
import {
	groupSupplementsByHour,
	resolveSupplementsForDay,
} from "@/lib/supplements";
import type { MealMap, Profile, ScheduleDay } from "@/lib/types";

type Props = {
	mealMap: MealMap;
	day: ScheduleDay;
	profile: Profile;
};

// Timeline window: 06:00 → 22:00 (16 hours).
const WIN_START = 6;
const WIN_END = 22;
const WIN_SPAN = WIN_END - WIN_START;
const TIMELINE_HEIGHT = 520; // taller for breathing room

function hourToTop(hour: number): number {
	const clamped = Math.max(WIN_START, Math.min(WIN_END, hour));
	return ((clamped - WIN_START) / WIN_SPAN) * 100;
}

type MealEntry = {
	hour: number;
	label: string;
	name: string;
	emoji: string;
	kcal: number;
	/** Set if this meal needs cooking — rendered as a chip stacked above the card. */
	cook?: {
		startLabel: string;
		totalMin: number;
	};
};

export function DailyTimeline({ mealMap, day, profile }: Props) {
	// ── Build meal entries; each may have an attached cook chip ──
	const mealEntries: MealEntry[] = MEAL_EVENTS.map((ev) => {
		const meal = mealMap[ev.key];
		const cook = startCookingAt(ev.key, meal);
		return {
			hour: ev.hour,
			label: ev.label,
			name: meal.name,
			emoji: meal.emoji,
			kcal: meal.macros.gio.cal,
			cook: cook.requiresCooking
				? { startLabel: cook.startLabel, totalMin: cook.totalMin }
				: undefined,
		};
	});

	// ── Resolve supplements for THIS specific day + person ──
	const resolvedSupps = resolveSupplementsForDay(day, profile);
	const suppGroups = groupSupplementsByHour(resolvedSupps);

	const eatStartPct = hourToTop(PROTOCOL.eatStart);
	const eatEndPct = hourToTop(PROTOCOL.eatEnd);

	const hourMarks = [6, 9, 12, 15, 18, 21];

	// Constants matching the CSS grid
	const HOUR_GUTTER_PX = 44;
	const SUPP_GUTTER_PX = 56;

	return (
		<section className="px-4 pt-4 sm:px-6">
			<div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
				<div className="flex items-center justify-between pb-3">
					<h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
						Daily Timeline
					</h2>
					<span className="text-[11px] font-medium text-muted">
						{PROTOCOL.label} · eat {formatHour(PROTOCOL.eatStart)}–
						{formatHour(PROTOCOL.eatEnd)}
					</span>
				</div>

				<div className="relative" style={{ height: TIMELINE_HEIGHT }}>
					{/* Eat-window background — strictly inside the meals column */}
					<div
						className="pointer-events-none absolute inset-y-0 overflow-hidden"
						style={{
							left: HOUR_GUTTER_PX,
							right: SUPP_GUTTER_PX,
						}}
					>
						<div
							className="absolute inset-x-0 rounded-xl bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] ring-1 ring-[var(--accent)]/25"
							style={{
								top: `${eatStartPct}%`,
								height: `${eatEndPct - eatStartPct}%`,
							}}
						/>
					</div>

					{/* Hour ticks — full-width horizontal rules with the label in left gutter */}
					{hourMarks.map((h) => (
						<div
							key={h}
							className="pointer-events-none absolute inset-x-0 flex items-center"
							style={{ top: `${hourToTop(h)}%`, transform: "translateY(-50%)" }}
						>
							<span
								className="shrink-0 text-right text-[10px] font-semibold tabular-nums text-muted-2"
								style={{ width: HOUR_GUTTER_PX - 6 }}
							>
								{h.toString().padStart(2, "0")}:00
							</span>
							<span
								className="ml-1.5 h-px flex-1 bg-border/40"
								style={{ marginRight: SUPP_GUTTER_PX - 6 }}
							/>
						</div>
					))}

					{/* Meal entries — each renders the cook chip stacked directly above
              its meal card so they never collide on the timeline */}
					{mealEntries.map((ev) => (
						<div
							key={`meal-${ev.hour}`}
							className="absolute flex flex-col gap-0.5"
							style={{
								top: `${hourToTop(ev.hour)}%`,
								left: HOUR_GUTTER_PX + 4,
								right: SUPP_GUTTER_PX + 4,
								transform: "translateY(-50%)",
							}}
						>
							{ev.cook && (
								<span className="self-start inline-flex items-center gap-1 rounded-md border border-dashed border-[var(--accent)]/40 bg-surface-2 px-1.5 py-0.5 text-[9px] font-semibold text-[var(--accent)]">
									<ChefHat className="h-2.5 w-2.5" />
									Start {ev.cook.startLabel} · {ev.cook.totalMin} min
								</span>
							)}
							<div className="flex items-center gap-2 rounded-xl border border-[var(--accent)]/45 bg-surface px-2.5 py-1.5 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.5)]">
								<span className="text-base leading-none">{ev.emoji}</span>
								<div className="min-w-0 flex-1">
									<div className="flex items-baseline gap-1.5">
										<span className="text-[9px] font-bold uppercase tracking-wider text-[var(--accent)]">
											{ev.label}
										</span>
										<span className="text-[9px] font-medium tabular-nums text-muted-2">
											{formatHour(ev.hour)}
										</span>
									</div>
									<div className="truncate text-[11px] font-semibold leading-tight">
										{ev.name}
									</div>
								</div>
							</div>
						</div>
					))}

					{/* Supplements column — strictly to the right of meals, no overlap */}
					{suppGroups.map((group) => (
						<div
							key={`supp-${group.hour}`}
							className="absolute flex flex-col items-end gap-0.5"
							style={{
								top: `${hourToTop(group.hour)}%`,
								right: 0,
								width: SUPP_GUTTER_PX,
								transform: "translateY(-50%)",
							}}
						>
							{group.items.slice(0, 3).map((s, i) => (
								<span
									key={s.id}
									title={`${s.name} — ${s.dose} (${s.context})`}
									className="inline-flex max-w-full items-center gap-0.5 rounded-md border border-border bg-surface-2/95 px-1 py-0.5 text-[8px] font-semibold text-muted shadow-sm"
									style={{
										transform: i > 0 ? `translateX(-${i * 4}px)` : undefined,
									}}
								>
									<Pill className="h-2 w-2 shrink-0 text-[var(--accent)]" />
									<span className="truncate">{s.name.split(" ")[0]}</span>
								</span>
							))}
							{group.items.length > 3 && (
								<span className="inline-flex items-center rounded-md border border-border bg-surface-2/95 px-1 py-px text-[8px] font-semibold text-muted-2">
									+{group.items.length - 3}
								</span>
							)}
						</div>
					))}
				</div>

				{/* Legend */}
				<div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3 text-[10px] text-muted-2">
					<span className="flex items-center gap-1">
						<span className="h-2 w-2 rounded-sm bg-[color-mix(in_oklab,var(--accent)_30%,transparent)] ring-1 ring-[var(--accent)]/40" />
						Eat window
					</span>
					<span className="flex items-center gap-1">
						<Utensils className="h-3 w-3" /> Meal
					</span>
					<span className="flex items-center gap-1">
						<ChefHat className="h-3 w-3" /> Start cook
					</span>
					<span className="flex items-center gap-1">
						<Pill className="h-3 w-3" /> Supplement
					</span>
					<span className="ml-auto text-[10px] text-muted-2">
						{resolvedSupps.length} supps today
					</span>
				</div>
			</div>
		</section>
	);
}
