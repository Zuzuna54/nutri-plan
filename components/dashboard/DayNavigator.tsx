"use client";

import { useEffect, useRef } from "react";
import { SCHEDULE } from "@/data/schedule";
import type { Profile } from "@/lib/types";
import { cn } from "@/lib/utils";
import { isWorkoutDay } from "@/lib/workout";

type Props = {
	day: number;
	profile: Profile;
	onChange: (day: number) => void;
};

export function DayNavigator({ day, profile, onChange }: Props) {
	const scrollRef = useRef<HTMLDivElement>(null);
	const activeRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		activeRef.current?.scrollIntoView({
			behavior: "smooth",
			inline: "center",
			block: "nearest",
		});
	}, [day]);

	const current = SCHEDULE[day - 1];
	const currentIsWorkout = isWorkoutDay(current, profile);

	return (
		<section className="px-4 pt-4 sm:px-6">
			<div className="flex items-center justify-between pb-2">
				<h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
					Day Selector
				</h2>
				<span className="text-[11px] font-medium text-muted">
					{current.week} · {current.wday} · {profile.name}
				</span>
			</div>

			<div
				ref={scrollRef}
				className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-px-4 px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6"
			>
				{SCHEDULE.map((d) => {
					const active = d.day === day;
					const isSecondWeek = d.week === "W2";
					const isWorkout = isWorkoutDay(d, profile);
					return (
						<button
							key={d.day}
							ref={active ? activeRef : null}
							onClick={() => onChange(d.day)}
							className={cn(
								"relative flex min-w-[58px] snap-center flex-col items-center rounded-xl border px-2 py-2.5 transition-all duration-200",
								active
									? "border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_12%,transparent)]"
									: "border-border bg-surface hover:border-border-strong active:scale-95",
							)}
							aria-label={`Day ${d.day}, ${d.wday}${isWorkout ? ", workout day" : ""}`}
							aria-pressed={active}
						>
							<span
								className={cn(
									"text-[9px] font-semibold uppercase tracking-wider",
									active ? "text-[var(--accent)]" : "text-muted-2",
								)}
							>
								{d.wday}
							</span>
							<span
								className={cn(
									"text-lg font-bold leading-none sm:text-xl",
									active ? "text-[var(--accent)]" : "text-foreground",
								)}
							>
								{d.day}
							</span>
							<div className="mt-1 flex h-1.5 gap-0.5">
								{isWorkout && (
									<span
										className="h-1.5 w-1.5 rounded-full bg-success"
										aria-label="Workout"
									/>
								)}
								{d.batch && (
									<span
										className="h-1.5 w-1.5 rounded-full bg-warning"
										aria-label="Batch prep"
									/>
								)}
							</div>
							{isSecondWeek && !active && (
								<span className="absolute right-1 top-1 h-1 w-1 rounded-full bg-border-strong" />
							)}
						</button>
					);
				})}
			</div>

			<div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted">
				<span className="flex items-center gap-1">
					<span className="h-1.5 w-1.5 rounded-full bg-success" />{" "}
					{profile.name}&apos;s workout
				</span>
				<span className="flex items-center gap-1">
					<span className="h-1.5 w-1.5 rounded-full bg-warning" /> Batch prep
				</span>
				{currentIsWorkout && (
					<span className="text-success">· Include S4 shake post-workout</span>
				)}
				{current.batch && (
					<span className="text-warning">· Sunday prep day</span>
				)}
			</div>
		</section>
	);
}
