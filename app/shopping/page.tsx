"use client";

import { ArrowLeft, Pill, RotateCcw, Sparkles } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { BottomNav } from "@/components/dashboard/BottomNav";
import { Checkbox } from "@/components/ui/checkbox";
import { PROFILES } from "@/data/profiles";
import { usePersistedState } from "@/hooks/usePersistedState";
import {
	aggregateGroceriesForWeek,
	groupAggregatedByCategory,
} from "@/lib/groceries";
import { computeAllSupplementsForCycle } from "@/lib/supplements";
import type { AggregatedGrocery, PersonKey } from "@/lib/types";
import { cn } from "@/lib/utils";

type Checked = Record<string, boolean>;
type TabKey = "w1" | "w2" | "supps";

const TABS: Array<{ key: TabKey; label: string; sub: string }> = [
	{ key: "w1", label: "Week 1", sub: "Days 1–7" },
	{ key: "w2", label: "Week 2", sub: "Days 8–14" },
	{ key: "supps", label: "Supps", sub: "Bi-weekly" },
];

export default function ShoppingPage() {
	const [person] = usePersistedState<PersonKey>("person", "gio");
	const [tab, setTab] = usePersistedState<TabKey>("shopping-tab", "w1");
	const [checkedW1, setCheckedW1] = usePersistedState<Checked>(
		"grocery-w1",
		{},
	);
	const [checkedW2, setCheckedW2] = usePersistedState<Checked>(
		"grocery-w2",
		{},
	);
	const [checkedSupps, setCheckedSupps] = usePersistedState<Checked>(
		"grocery-supps",
		{},
	);

	const profile = PROFILES[person];

	const week1 = useMemo(() => aggregateGroceriesForWeek(1), []);
	const week2 = useMemo(() => aggregateGroceriesForWeek(2), []);
	const supps = useMemo(() => computeAllSupplementsForCycle(14), []);

	const groupedW1 = useMemo(() => groupAggregatedByCategory(week1), [week1]);
	const groupedW2 = useMemo(() => groupAggregatedByCategory(week2), [week2]);

	const accentStyle = {
		"--accent": profile.accent,
		"--accent-dim": profile.accentDim,
	} as React.CSSProperties;

	return (
		<div style={accentStyle} className="min-h-screen pb-24 sm:pb-10">
			<header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
				<div className="mx-auto max-w-2xl px-4 py-3 sm:px-6">
					<div className="flex items-center justify-between gap-3">
						<div className="flex min-w-0 items-center gap-3">
							<Link
								href="/dashboard"
								aria-label="Back to plan"
								className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-2 text-muted transition hover:text-foreground"
							>
								<ArrowLeft className="h-4 w-4" />
							</Link>
							<div className="min-w-0">
								<h1 className="truncate text-lg font-bold tracking-tight sm:text-xl">
									Shopping List
								</h1>
								<p className="truncate text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
									Both people · weekly + bi-weekly
								</p>
							</div>
						</div>
					</div>

					{/* Tabs */}
					<div
						role="tablist"
						aria-label="Shopping list sections"
						className="mt-3 flex gap-1 rounded-xl border border-border bg-surface-2 p-1"
					>
						{TABS.map((t) => {
							const active = tab === t.key;
							return (
								<button
									key={t.key}
									role="tab"
									aria-selected={active}
									onClick={() => setTab(t.key)}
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
				{tab === "w1" && (
					<GroceryTab
						grouped={groupedW1}
						allItems={week1}
						checked={checkedW1}
						setChecked={setCheckedW1}
						label="Week 1"
						sub="Days 1–7 · Mon → Sun"
					/>
				)}
				{tab === "w2" && (
					<GroceryTab
						grouped={groupedW2}
						allItems={week2}
						checked={checkedW2}
						setChecked={setCheckedW2}
						label="Week 2"
						sub="Days 8–14 · Mon → Sun"
					/>
				)}
				{tab === "supps" && (
					<SupplementsTab
						supps={supps}
						checked={checkedSupps}
						setChecked={setCheckedSupps}
					/>
				)}
			</main>

			<BottomNav />
		</div>
	);
}

// ─── Sub-components ──────────────────────────────────────────────────────────

type GroceryTabProps = {
	grouped: ReturnType<typeof groupAggregatedByCategory>;
	allItems: AggregatedGrocery[];
	checked: Checked;
	setChecked: (v: Checked | ((prev: Checked) => Checked)) => void;
	label: string;
	sub: string;
};

function GroceryTab({
	grouped,
	allItems,
	checked,
	setChecked,
	label,
	sub,
}: GroceryTabProps) {
	const totalItems = allItems.length;
	const checkedCount = allItems.filter((a) => checked[a.id]).length;
	const progress =
		totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;

	const toggle = (id: string) =>
		setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
	const reset = () => setChecked({});

	return (
		<>
			{/* Progress card */}
			<section className="px-4 pt-4 sm:px-6">
				<div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
					<div className="flex items-end justify-between">
						<div>
							<div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
								{label} Progress
							</div>
							<div className="mt-0.5 flex items-baseline gap-1">
								<span className="text-3xl font-bold tabular-nums sm:text-4xl">
									{checkedCount}
								</span>
								<span className="text-sm font-medium text-muted">
									/ {totalItems} items
								</span>
							</div>
							<p className="text-[11px] text-muted-2">{sub}</p>
						</div>
						<div className="flex flex-col items-end gap-2">
							<span className="text-lg font-bold tabular-nums text-[var(--accent)]">
								{progress}%
							</span>
							<button
								onClick={reset}
								className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[10px] font-semibold text-muted transition hover:text-foreground"
							>
								<RotateCcw className="h-2.5 w-2.5" />
								Reset
							</button>
						</div>
					</div>
					<div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-3">
						<div
							className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-500"
							style={{ width: `${progress}%` }}
						/>
					</div>
					<p className="mt-3 flex items-center gap-1.5 text-[10px] text-muted-2">
						<Sparkles className="h-3 w-3 text-[var(--accent)]" />
						Auto-calculated from this week&apos;s meals (both people)
					</p>
				</div>
			</section>

			{/* Categories */}
			<div className="space-y-4 px-4 pt-4 sm:px-6">
				{grouped.map(({ category, items }) => {
					const catChecked = items.filter((it) => checked[it.id]).length;
					return (
						<section
							key={category.category}
							className="rounded-2xl border border-border bg-surface"
						>
							<div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
								<div className="flex items-center gap-2.5">
									<span className="text-lg">{category.emoji}</span>
									<h2 className="text-[13px] font-bold uppercase tracking-wider">
										{category.category}
									</h2>
								</div>
								<span className="text-[11px] font-semibold tabular-nums text-muted">
									{catChecked}/{items.length}
								</span>
							</div>
							<ul>
								{items.map((it, idx) => {
									const isChecked = !!checked[it.id];
									return (
										<li
											key={it.id}
											className={cn(
												"px-4 py-3 sm:px-5",
												idx !== items.length - 1 && "border-b border-border/60",
											)}
										>
											<div className="flex items-start gap-3">
												<Checkbox
													id={it.id}
													checked={isChecked}
													onCheckedChange={() => toggle(it.id)}
													className="mt-0.5"
												/>
												<label
													htmlFor={it.id}
													className={cn(
														"flex min-w-0 flex-1 cursor-pointer flex-col gap-0.5 transition-colors",
														isChecked && "text-muted-2",
													)}
												>
													<div className="flex items-baseline justify-between gap-2">
														<span
															className={cn(
																"min-w-0 truncate text-[14px] font-semibold",
																isChecked && "line-through",
															)}
														>
															{it.name}
														</span>
														<span
															className={cn(
																"shrink-0 text-[12px] font-bold tabular-nums text-[var(--accent)]",
																isChecked && "text-muted-2 line-through",
															)}
														>
															{it.displayQty}
														</span>
													</div>
													<div className="flex flex-wrap items-center gap-1 text-[10px] text-muted-2">
														<span>
															Used in {it.usedInMeals.length} meal
															{it.usedInMeals.length === 1 ? "" : "s"}
														</span>
														<span>·</span>
														<span>{it.mealCount}× / week</span>
														<div className="flex flex-wrap gap-0.5">
															{it.usedInMeals.slice(0, 6).map((code) => (
																<span
																	key={code}
																	className="rounded border border-border bg-surface-2 px-1 py-px font-mono text-[9px] font-semibold text-muted"
																>
																	{code}
																</span>
															))}
															{it.usedInMeals.length > 6 && (
																<span className="font-mono text-[9px] text-muted-2">
																	+{it.usedInMeals.length - 6}
																</span>
															)}
														</div>
													</div>
												</label>
											</div>
										</li>
									);
								})}
							</ul>
						</section>
					);
				})}
			</div>

			<footer className="px-4 pb-8 pt-6 text-[11px] leading-relaxed text-muted-2 sm:px-6">
				<p>
					Quantities computed from <code>data/meals.ts</code> for the days in
					this week. Edit a meal recipe and quantities update automatically.
				</p>
			</footer>
		</>
	);
}

type SupplementsTabProps = {
	supps: ReturnType<typeof computeAllSupplementsForCycle>;
	checked: Checked;
	setChecked: (v: Checked | ((prev: Checked) => Checked)) => void;
};

function SupplementsTab({ supps, checked, setChecked }: SupplementsTabProps) {
	const total = supps.length;
	const done = supps.filter((s) => checked[s.id]).length;
	const progress = total > 0 ? Math.round((done / total) * 100) : 0;
	const toggle = (id: string) =>
		setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
	const reset = () => setChecked({});

	return (
		<>
			<section className="px-4 pt-4 sm:px-6">
				<div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
					<div className="flex items-end justify-between">
						<div>
							<div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
								Supplement Stack
							</div>
							<div className="mt-0.5 flex items-baseline gap-1">
								<span className="text-3xl font-bold tabular-nums sm:text-4xl">
									{done}
								</span>
								<span className="text-sm font-medium text-muted">
									/ {total} items
								</span>
							</div>
							<p className="text-[11px] text-muted-2">
								Bi-weekly need · 14 days · both people
							</p>
						</div>
						<div className="flex flex-col items-end gap-2">
							<span className="text-lg font-bold tabular-nums text-[var(--accent)]">
								{progress}%
							</span>
							<button
								onClick={reset}
								className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[10px] font-semibold text-muted transition hover:text-foreground"
							>
								<RotateCcw className="h-2.5 w-2.5" />
								Reset
							</button>
						</div>
					</div>
					<div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-3">
						<div
							className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-500"
							style={{ width: `${progress}%` }}
						/>
					</div>
					<p className="mt-3 flex items-center gap-1.5 text-[10px] text-muted-2">
						<Sparkles className="h-3 w-3 text-[var(--accent)]" />
						Most supplements last weeks per bottle — restock when you actually
						run out, not every cycle
					</p>
				</div>
			</section>

			<section className="px-4 pt-4 sm:px-6">
				<div className="rounded-2xl border border-border bg-surface">
					<div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
						<div className="flex items-center gap-2.5">
							<Pill className="h-4 w-4 text-[var(--accent)]" />
							<h2 className="text-[13px] font-bold uppercase tracking-wider">
								Supplements
							</h2>
						</div>
						<span className="text-[11px] font-semibold tabular-nums text-muted">
							{done}/{total}
						</span>
					</div>
					<ul>
						{supps.map((s, idx) => {
							const isChecked = !!checked[s.id];
							return (
								<li
									key={s.id}
									className={cn(
										"px-4 py-3 sm:px-5",
										idx !== supps.length - 1 && "border-b border-border/60",
									)}
								>
									<div className="flex items-start gap-3">
										<Checkbox
											id={`supp-${s.id}`}
											checked={isChecked}
											onCheckedChange={() => toggle(s.id)}
											className="mt-0.5"
										/>
										<label
											htmlFor={`supp-${s.id}`}
											className={cn(
												"flex min-w-0 flex-1 cursor-pointer flex-col gap-0.5 transition-colors",
												isChecked && "text-muted-2",
											)}
										>
											<div className="flex items-baseline justify-between gap-2">
												<span
													className={cn(
														"min-w-0 truncate text-[14px] font-semibold",
														isChecked && "line-through",
													)}
												>
													{s.name}
												</span>
												<span
													className={cn(
														"shrink-0 text-[12px] font-bold tabular-nums text-[var(--accent)]",
														isChecked && "text-muted-2 line-through",
													)}
												>
													{s.total} {s.unit}
													{s.unit !== "g" && s.total !== 1 ? "s" : ""}
												</span>
											</div>
											<div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] text-muted-2">
												<span className="rounded border border-border bg-surface-2 px-1 py-px font-mono text-[9px] font-medium">
													{s.doseLabel}
												</span>
												<span>·</span>
												<span>{s.contextLabel}</span>
												<span>·</span>
												<span>{s.uses} doses / 2 weeks</span>
											</div>
										</label>
									</div>
								</li>
							);
						})}
					</ul>
				</div>
			</section>

			<footer className="px-4 pb-8 pt-6 text-[11px] leading-relaxed text-muted-2 sm:px-6">
				<p>
					Totals = dose × days × 2 people. Workout-only items (e.g. whey) only
					count on training days. Buy bottles/tubs sized for several weeks at
					once — this list shows the actual consumption per cycle so you know
					when to top up.
				</p>
			</footer>
		</>
	);
}
