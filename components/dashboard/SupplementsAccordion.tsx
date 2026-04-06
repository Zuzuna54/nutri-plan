"use client";

import { Pill } from "lucide-react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { formatHour } from "@/lib/protocol";
import { resolveSupplementsForDay } from "@/lib/supplements";
import type { Profile, ScheduleDay } from "@/lib/types";

export function SupplementsAccordion({
	day,
	profile,
}: {
	day: ScheduleDay;
	profile: Profile;
}) {
	const resolved = resolveSupplementsForDay(day, profile);

	return (
		<section className="px-4 pt-4 sm:px-6">
			<Accordion type="single" collapsible>
				<AccordionItem
					value="supps"
					className="rounded-2xl border border-border bg-surface"
				>
					<AccordionTrigger className="px-4 py-4 hover:no-underline sm:px-5">
						<div className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2 text-muted">
								<Pill className="h-4 w-4" />
							</div>
							<div className="text-left">
								<div className="text-[10px] font-bold uppercase tracking-wider text-muted">
									Daily Stack
								</div>
								<div className="text-[15px] font-semibold">
									Supplements ({resolved.length} today)
								</div>
							</div>
						</div>
					</AccordionTrigger>
					<AccordionContent className="px-4 pb-5 pt-0 sm:px-5">
						<ul className="space-y-2.5">
							{resolved.map((s) => (
								<li
									key={s.id}
									className="rounded-xl border border-border bg-surface-2 px-3 py-2.5"
								>
									<div className="flex items-baseline justify-between gap-2">
										<span className="text-[13px] font-semibold">{s.name}</span>
										<span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] tabular-nums">
											{formatHour(s.hour)}
										</span>
									</div>
									<div className="mt-0.5 flex items-baseline justify-between gap-2">
										<span className="text-[11px] font-medium text-muted-2">
											{s.doseLabel}
										</span>
										<span className="text-[10px] uppercase tracking-wider text-muted-2">
											{s.context}
										</span>
									</div>
									<p className="mt-1 text-[12px] leading-snug text-muted">
										{s.reason}
									</p>
								</li>
							))}
						</ul>
					</AccordionContent>
				</AccordionItem>
			</Accordion>
		</section>
	);
}
