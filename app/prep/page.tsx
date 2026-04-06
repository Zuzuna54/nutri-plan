"use client";

import {
	ChefHat,
	ClipboardList,
	Clock,
	Flame,
	Timer,
	Users,
} from "lucide-react";
import { useMemo } from "react";
import { BottomNav } from "@/components/dashboard/BottomNav";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { MEALS } from "@/data/meals";
import { PROFILES } from "@/data/profiles";
import { usePersistedState } from "@/hooks/usePersistedState";
import { formatIngredient } from "@/lib/format";
import {
	deriveBatchPrepItems,
	deriveBatchTasks,
	getWeekCookPlan,
	type WeekCookPlan,
} from "@/lib/prep";
import type { BatchPrepItem, PersonKey, Profile, WeekDay } from "@/lib/types";
import { cn } from "@/lib/utils";
import { isWorkoutDay } from "@/lib/workout";

type WeekKey = "w1" | "w2";
type Checked = Record<string, boolean>;

const WEEK_TABS: Array<{ key: WeekKey; label: string; sub: string }> = [
	{ key: "w1", label: "Week 1", sub: "Days 1–7" },
	{ key: "w2", label: "Week 2", sub: "Days 8–14" },
];

export default function PrepPage() {
	const [person] = usePersistedState<PersonKey>("person", "gio");
	const [week, setWeek] = usePersistedState<WeekKey>("prep-week", "w1");
	const [batchDoneW1, setBatchDoneW1] = usePersistedState<Checked>(
		"prep-batch-w1",
		{},
	);
	const [batchDoneW2, setBatchDoneW2] = usePersistedState<Checked>(
		"prep-batch-w2",
		{},
	);

	const profile = PROFILES[person];

	const weekNum = week === "w1" ? 1 : 2;
	const cookPlan = useMemo(() => getWeekCookPlan(weekNum), [weekNum]);
	const batchItems = useMemo(() => deriveBatchPrepItems(weekNum), [weekNum]);
	const batchNotes = useMemo(() => {
		// Free-text prepAhead notes for the meals in this week (e.g. "Soak oats night before")
		const startDay = weekNum === 1 ? 1 : 8;
		return deriveBatchTasks(startDay, 7);
	}, [weekNum]);

	const batchDone = week === "w1" ? batchDoneW1 : batchDoneW2;
	const setBatchDone = week === "w1" ? setBatchDoneW1 : setBatchDoneW2;
	const toggleBatch = (id: string) =>
		setBatchDone((prev) => ({ ...prev, [id]: !prev[id] }));

	const accentStyle = {
		"--accent": profile.accent,
		"--accent-dim": profile.accentDim,
	} as React.CSSProperties;

	const hours = Math.floor(cookPlan.totalCookMin / 60);
	const mins = cookPlan.totalCookMin % 60;
	const totalLabel = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;

	return (
		<div style={accentStyle} className="min-h-screen pb-24 sm:pb-10">
			<header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
				<div className="mx-auto max-w-2xl px-4 py-3 sm:px-6">
					<div className="flex items-center justify-between gap-3">
						<div className="min-w-0">
							<h1 className="truncate text-lg font-bold tracking-tight sm:text-xl">
								Meal Prep
							</h1>
							<p className="truncate text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
								Full cycle · both people
							</p>
						</div>
						<span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] px-3 py-1.5 text-[11px] font-semibold text-[var(--accent)]">
							<Timer className="h-3 w-3" /> {totalLabel} cook
						</span>
					</div>

					{/* Week tabs */}
					<div
						role="tablist"
						aria-label="Week selector"
						className="mt-3 flex gap-1 rounded-xl border border-border bg-surface-2 p-1"
					>
						{WEEK_TABS.map((t) => {
							const active = week === t.key;
							return (
								<button
									key={t.key}
									role="tab"
									aria-selected={active}
									onClick={() => setWeek(t.key)}
									className={cn(
										"flex flex-1 flex-col items-center rounded-lg py-1.5 text-center transition-all duration-200",
										active
											? "bg-[var(--accent)] text-white shadow-sm"
											: "text-muted hover:text-foreground",
									)}
								>
									<span className="text-[12px] font-bold leading-tight">
										{t.label}
									</span>
									<span
										className={cn(
											"text-[9px] font-medium uppercase tracking-wider",
											active ? "text-white/80" : "text-muted-2",
										)}
									>
										{t.sub}
									</span>
								</button>
							);
						})}
					</div>
				</div>
			</header>

			<main className="mx-auto max-w-2xl">
				<PrepSummaryCard cookPlan={cookPlan} batchItems={batchItems} />
				<BatchPrepSection
					batchItems={batchItems}
					batchNotes={batchNotes}
					checked={batchDone}
					onToggle={toggleBatch}
					weekNum={weekNum}
				/>
				<CookSchedule cookPlan={cookPlan} profile={profile} person={person} />

				<footer className="px-4 pb-8 pt-6 text-[11px] leading-relaxed text-muted-2 sm:px-6">
					<p>
						Batch prep totals are auto-derived from every meal whose recipe
						references a &quot;from batch&quot; ingredient. Edit a meal in
						<code> data/meals.ts</code> and the totals here update on rebuild.
						All quantities are summed for both people; the per-person split is
						shown next to each item.
					</p>
				</footer>
			</main>

			<BottomNav />
		</div>
	);
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function PrepSummaryCard({
	cookPlan,
	batchItems,
}: {
	cookPlan: WeekCookPlan;
	batchItems: BatchPrepItem[];
}) {
	const hours = Math.floor(cookPlan.totalCookMin / 60);
	const mins = cookPlan.totalCookMin % 60;
	return (
		<section className="px-4 pt-4 sm:px-6">
			<div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
				<div className="grid grid-cols-3 gap-3">
					<Stat
						label="Cooks"
						value={cookPlan.totalMealsToCook.toString()}
						sub={`across ${cookPlan.days.filter((d) => d.slots.length).length} days`}
					/>
					<Stat
						label="Active time"
						value={`${hours}h${mins ? ` ${mins}m` : ""}`}
						sub="prep + cook"
					/>
					<Stat
						label="Batch items"
						value={batchItems.length.toString()}
						sub="Sunday prep"
					/>
				</div>
			</div>
		</section>
	);
}

function Stat({
	label,
	value,
	sub,
}: {
	label: string;
	value: string;
	sub: string;
}) {
	return (
		<div className="flex flex-col">
			<span className="text-[9px] font-semibold uppercase tracking-wider text-muted">
				{label}
			</span>
			<span className="mt-0.5 text-2xl font-bold tabular-nums leading-tight sm:text-3xl">
				{value}
			</span>
			<span className="text-[10px] text-muted-2">{sub}</span>
		</div>
	);
}

function BatchPrepSection({
	batchItems,
	batchNotes,
	checked,
	onToggle,
	weekNum,
}: {
	batchItems: BatchPrepItem[];
	batchNotes: Array<{ id: string; task: string; mealCodes: string[] }>;
	checked: Checked;
	onToggle: (id: string) => void;
	weekNum: number;
}) {
	return (
		<section className="px-4 pt-4 sm:px-6">
			<div className="rounded-2xl border border-border bg-surface">
				<div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
					<div className="flex items-center gap-2.5">
						<div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/15 text-warning">
							<ClipboardList className="h-4 w-4" />
						</div>
						<div>
							<h2 className="text-[13px] font-bold uppercase tracking-wider">
								Sunday Batch · Week {weekNum}
							</h2>
							<p className="text-[10px] text-muted">
								Quantities for both people combined
							</p>
						</div>
					</div>
					<span className="text-[11px] font-semibold tabular-nums text-muted">
						{batchItems.filter((b) => checked[b.id]).length}/{batchItems.length}
					</span>
				</div>

				{batchItems.length === 0 ? (
					<p className="px-4 py-6 text-center text-[13px] text-muted-2 sm:px-5">
						No batch prep needed for week {weekNum}.
					</p>
				) : (
					<ul className="p-2 sm:p-3">
						{batchItems.map((item) => {
							const isDone = !!checked[item.id];
							return (
								<li
									key={item.id}
									className="rounded-xl px-3 py-3 transition-colors hover:bg-surface-2/60"
								>
									<div className="flex items-start gap-3">
										<Checkbox
											id={item.id}
											checked={isDone}
											onCheckedChange={() => onToggle(item.id)}
											className="mt-0.5"
										/>
										<div
											className={cn("min-w-0 flex-1", isDone && "opacity-50")}
										>
											<div className="flex items-baseline justify-between gap-2">
												<label
													htmlFor={item.id}
													className={cn(
														"cursor-pointer text-[14px] font-semibold",
														isDone && "line-through",
													)}
												>
													{item.groceryName}
												</label>
												<span
													className={cn(
														"shrink-0 text-[14px] font-bold tabular-nums text-[var(--accent)]",
														isDone && "text-muted-2 line-through",
													)}
												>
													{item.displayCombined}
												</span>
											</div>
											{/* Per-person split */}
											<div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px]">
												<span className="rounded-md border border-border bg-surface-2 px-1.5 py-0.5 font-semibold text-muted">
													<span className="text-[var(--color-gio,#3b82f6)]">
														Gio
													</span>{" "}
													<span className="tabular-nums">
														{item.displayGio}
													</span>
												</span>
												<span className="rounded-md border border-border bg-surface-2 px-1.5 py-0.5 font-semibold text-muted">
													<span className="text-[var(--color-zefyra,#ec4899)]">
														Zefyra
													</span>{" "}
													<span className="tabular-nums">
														{item.displayZefyra}
													</span>
												</span>
											</div>
											{/* Meal chips */}
											<div className="mt-1.5 flex flex-wrap gap-1">
												{item.consumedBy.map((m) => (
													<span
														key={m.mealCode}
														className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-2/60 px-1.5 py-0.5 text-[10px] font-medium text-muted"
													>
														<span>{m.emoji}</span>
														<span className="font-mono font-semibold">
															{m.mealCode}
														</span>
														<span className="text-muted-2 tabular-nums">
															{m.gio}+{m.zefyra}
														</span>
													</span>
												))}
											</div>
										</div>
									</div>
								</li>
							);
						})}
					</ul>
				)}

				{/* Free-text prep notes (from prepAhead string field) */}
				{batchNotes.length > 0 && (
					<div className="border-t border-border px-4 py-3 sm:px-5">
						<h3 className="mb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-2">
							Notes
						</h3>
						<ul className="space-y-1.5">
							{batchNotes.map((n) => (
								<li
									key={n.id}
									className="flex items-start gap-2 text-[12px] leading-snug text-muted"
								>
									<span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
									<span>{n.task}</span>
								</li>
							))}
						</ul>
					</div>
				)}
			</div>
		</section>
	);
}

function CookSchedule({
	cookPlan,
	profile,
	person,
}: {
	cookPlan: WeekCookPlan;
	profile: Profile;
	person: PersonKey;
}) {
	return (
		<section className="px-4 pt-4 sm:px-6">
			<h2 className="flex items-center gap-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
				<ChefHat className="h-3 w-3" /> Cook Schedule · Week {cookPlan.weekNum}
			</h2>
			<div className="space-y-3">
				{cookPlan.days.map((d) => {
					const sched = { wday: d.wday as WeekDay, batch: d.batch } as {
						wday: WeekDay;
						batch: boolean;
					};
					const isWorkout = isWorkoutDay(
						{
							...sched,
							day: d.dayNum,
							week: cookPlan.weekNum === 1 ? "W1" : "W2",
							b: "",
							l: "",
							s: "",
							d: "",
						},
						profile,
					);
					return (
						<div
							key={d.dayNum}
							className="rounded-2xl border border-border bg-surface"
						>
							<div className="flex items-center justify-between border-b border-border px-4 py-2.5 sm:px-5">
								<div className="flex items-center gap-2">
									<span className="text-[10px] font-bold uppercase tracking-wider text-muted">
										{d.wday} · Day {d.dayNum}
									</span>
									{isWorkout && (
										<span
											className="h-1.5 w-1.5 rounded-full bg-success"
											title={`${profile.name}'s workout day`}
										/>
									)}
									{d.batch && (
										<span className="rounded-full bg-warning/15 px-1.5 py-0.5 text-[9px] font-bold text-warning">
											BATCH
										</span>
									)}
								</div>
								<span className="text-[10px] font-medium tabular-nums text-muted-2">
									{d.totalMin} min total
								</span>
							</div>
							{d.slots.length === 0 ? (
								<p className="px-4 py-3 text-[12px] italic text-muted-2 sm:px-5">
									No cooking — all meals are no-cook assembly today.
								</p>
							) : (
								<Accordion type="multiple" className="px-2 sm:px-3">
									{d.slots.map((slot) => (
										<MealRecipeItem
											key={slot.mealCode + slot.day}
											slot={slot}
											person={person}
										/>
									))}
								</Accordion>
							)}
						</div>
					);
				})}
			</div>
		</section>
	);
}

function MealRecipeItem({
	slot,
	person,
}: {
	slot: WeekCookPlan["days"][number]["slots"][number];
	person: PersonKey;
}) {
	const meal = MEALS[slot.mealCode];
	if (!meal) return null;

	return (
		<AccordionItem
			value={`${slot.day}-${slot.mealCode}`}
			className="border-b border-border/60 last:border-b-0"
		>
			<AccordionTrigger className="py-2.5 hover:no-underline">
				<div className="flex w-full items-center gap-3">
					<span className="text-lg leading-none">{slot.emoji}</span>
					<div className="min-w-0 flex-1 text-left">
						<div className="truncate text-[13px] font-semibold leading-snug">
							{slot.mealName}
						</div>
						<div className="mt-0.5 flex items-center gap-2 text-[10px] text-muted">
							<span className="capitalize">{slot.mealType}</span>
							<span>·</span>
							<span className="flex items-center gap-1">
								<Clock className="h-2.5 w-2.5" />
								{slot.totalMin}m
							</span>
							<span>·</span>
							<span className="flex items-center gap-1">
								<Flame className="h-2.5 w-2.5" />
								{meal.macros[person].cal} kcal
							</span>
						</div>
					</div>
					<div className="shrink-0 text-right">
						<div className="text-[9px] font-semibold uppercase tracking-wider text-muted-2">
							Start
						</div>
						<div className="text-[13px] font-bold tabular-nums text-[var(--accent)]">
							{slot.startLabel}
						</div>
					</div>
				</div>
			</AccordionTrigger>
			<AccordionContent className="pb-3 pt-1">
				{meal.prepNote && (
					<p className="mb-3 rounded-lg border border-border bg-surface-2 px-3 py-2 text-[11px] text-muted">
						<span className="font-semibold text-foreground/90">Note · </span>
						{meal.prepNote}
					</p>
				)}

				{/* Per-person ingredients side by side (stacked on mobile) */}
				<div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
					<PersonRation
						label="Gio"
						color="text-[#3b82f6]"
						ingredients={meal.ingredients.gio}
						macros={meal.macros.gio}
					/>
					<PersonRation
						label="Zefyra"
						color="text-[#ec4899]"
						ingredients={meal.ingredients.zefyra}
						macros={meal.macros.zefyra}
					/>
				</div>

				{meal.seasoning && meal.seasoning.length > 0 && (
					<p className="mb-3 text-[11px] italic text-muted-2">
						+ {meal.seasoning.join(" · ")}
					</p>
				)}

				{/* Recipe steps */}
				<div>
					<h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-2">
						Recipe
					</h4>
					<ol className="space-y-2">
						{meal.recipe.map((step, i) => (
							<li key={i} className="flex gap-3 text-[12px] leading-relaxed">
								<span
									className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-[var(--accent)]"
									style={{
										backgroundColor:
											"color-mix(in oklab, var(--accent) 14%, transparent)",
									}}
								>
									{i + 1}
								</span>
								<span className="text-foreground/90">{step}</span>
							</li>
						))}
					</ol>
				</div>
			</AccordionContent>
		</AccordionItem>
	);
}

function PersonRation({
	label,
	color,
	ingredients,
	macros,
}: {
	label: string;
	color: string;
	ingredients: import("@/lib/types").StructuredIngredient[];
	macros: import("@/lib/types").Macros;
}) {
	return (
		<div className="rounded-lg border border-border bg-surface-2/60 p-3">
			<div className="mb-2 flex items-center justify-between">
				<div className="flex items-center gap-1.5">
					<Users className={cn("h-3 w-3", color)} />
					<span
						className={cn(
							"text-[10px] font-bold uppercase tracking-wider",
							color,
						)}
					>
						{label}
					</span>
				</div>
				<span className="text-[10px] font-semibold tabular-nums text-muted">
					{macros.cal} kcal
				</span>
			</div>
			<ul className="space-y-1">
				{ingredients.map((ing, i) => (
					<li
						key={i}
						className="flex items-start gap-1.5 text-[11px] leading-snug text-foreground/90"
					>
						<span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]/70" />
						<span>{formatIngredient(ing)}</span>
					</li>
				))}
			</ul>
			<div className="mt-2 flex gap-2 border-t border-border/60 pt-2 text-[9px] tabular-nums text-muted-2">
				<span className="text-protein">P {macros.P}</span>
				<span className="text-carbs">C {macros.C}</span>
				<span className="text-fat">F {macros.F}</span>
			</div>
		</div>
	);
}
