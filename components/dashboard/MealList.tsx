"use client";

import type { MealMap, MealType, PersonKey } from "@/lib/types";
import { MealCard } from "./MealCard";

type Props = {
	mealMap: MealMap;
	person: PersonKey;
	expanded: string;
	onExpandedChange: (v: string) => void;
};

const ORDER: MealType[] = ["breakfast", "lunch", "snack", "dinner"];

export function MealList({
	mealMap,
	person,
	expanded,
	onExpandedChange,
}: Props) {
	return (
		<section className="px-4 pt-4 sm:px-6">
			<h2 className="pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
				Today&apos;s Meals
			</h2>
			<div className="space-y-3">
				{ORDER.map((t) => (
					<MealCard
						key={t}
						type={t}
						meal={mealMap[t]}
						person={person}
						value={expanded}
						onValueChange={onExpandedChange}
					/>
				))}
			</div>
		</section>
	);
}
