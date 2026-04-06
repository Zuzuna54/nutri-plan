"use client";

import { ChefHat, Clock, Flame } from "lucide-react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { startCookingAt } from "@/lib/cooking";
import { formatIngredient } from "@/lib/format";
import { MEAL_EVENT_BY_KEY } from "@/lib/protocol";
import type { Meal, MealType, PersonKey } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
	type: MealType;
	meal: Meal;
	person: PersonKey;
	value: string | undefined;
	onValueChange: (v: string) => void;
};

export function MealCard({ type, meal, person, value, onValueChange }: Props) {
	const event = MEAL_EVENT_BY_KEY[type];
	const cook = startCookingAt(type, meal);
	const macros = meal.macros[person];
	const ingredients = meal.ingredients[person];
	const totalTime = meal.prepTime + meal.cookTime;
	const itemId = `meal-${type}`;
	const open = value === itemId;

	return (
		<Accordion
			type="single"
			collapsible
			value={open ? itemId : ""}
			onValueChange={(v) => onValueChange(v)}
		>
			<AccordionItem
				value={itemId}
				className={cn(
					"rounded-2xl border bg-surface transition-colors",
					open ? "border-[var(--accent)]/60" : "border-border",
				)}
			>
				<AccordionTrigger className="px-4 py-4 hover:no-underline sm:px-5">
					<div className="flex min-w-0 flex-1 items-start gap-3">
						<div
							className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl"
							style={{
								backgroundColor:
									"color-mix(in oklab, var(--accent) 12%, transparent)",
							}}
						>
							{meal.emoji}
						</div>
						<div className="min-w-0 flex-1">
							<div className="flex items-center gap-1.5">
								<span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
									{event.label}
								</span>
								<span className="text-[10px] font-medium text-muted-2">
									· {cook.eatLabel}
								</span>
								{cook.requiresCooking && (
									<span className="ml-auto hidden items-center gap-1 text-[10px] font-medium text-muted-2 sm:flex">
										<ChefHat className="h-3 w-3" />
										Start {cook.startLabel}
									</span>
								)}
							</div>
							<h3 className="mt-0.5 truncate text-[15px] font-semibold leading-snug sm:text-base">
								{meal.name}
							</h3>
							<div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted">
								<span className="flex items-center gap-1 tabular-nums">
									<Flame className="h-3 w-3" /> {macros.cal} kcal
								</span>
								<span className="flex items-center gap-1 tabular-nums">
									<Clock className="h-3 w-3" /> {totalTime} min
								</span>
								<span className="text-protein tabular-nums">P {macros.P}</span>
								<span className="text-carbs tabular-nums">C {macros.C}</span>
								<span className="text-fat tabular-nums">F {macros.F}</span>
							</div>
							{cook.requiresCooking && (
								<div className="mt-1.5 inline-flex items-center gap-1 rounded-md border border-[var(--accent)]/30 bg-[color-mix(in_oklab,var(--accent)_8%,transparent)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent)] sm:hidden">
									<ChefHat className="h-3 w-3" />
									Start cooking {cook.startLabel}
								</div>
							)}
						</div>
					</div>
				</AccordionTrigger>
				<AccordionContent className="px-4 pb-5 pt-0 sm:px-5">
					{meal.prepNote && (
						<p className="mb-3 rounded-lg border border-border bg-surface-2 px-3 py-2 text-[12px] text-muted">
							<span className="font-semibold text-foreground/90">Note · </span>
							{meal.prepNote}
						</p>
					)}

					<div className="mb-4 flex flex-wrap gap-1.5">
						{meal.tags.map((t) => (
							<span
								key={t}
								className="rounded-full border border-border bg-surface-2 px-2 py-0.5 text-[10px] font-medium text-muted"
							>
								{t}
							</span>
						))}
					</div>

					<div className="space-y-4">
						<div>
							<h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-2">
								Ingredients
							</h4>
							<ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
								{ingredients.map((ing, i) => (
									<li
										key={i}
										className="flex items-start gap-2 text-[13px] leading-snug"
									>
										<span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
										<span>{formatIngredient(ing)}</span>
									</li>
								))}
							</ul>
							{meal.seasoning && meal.seasoning.length > 0 && (
								<p className="mt-2 text-[11px] italic text-muted-2">
									+ {meal.seasoning.join(" · ")}
								</p>
							)}
						</div>

						<div>
							<h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-2">
								Recipe
							</h4>
							<ol className="space-y-2">
								{meal.recipe.map((step, i) => (
									<li
										key={i}
										className="flex gap-3 text-[13px] leading-relaxed"
									>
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

						{macros.sugar !== undefined && (
							<div className="border-t border-border pt-3 text-[11px] text-muted">
								Sugars:{" "}
								<span className="tabular-nums text-foreground/80">
									{macros.sugar}g
								</span>
							</div>
						)}
					</div>
				</AccordionContent>
			</AccordionItem>
		</Accordion>
	);
}
