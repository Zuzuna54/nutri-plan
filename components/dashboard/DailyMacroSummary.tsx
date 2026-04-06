import { calPct } from "@/lib/calc";
import type { Macros, Profile } from "@/lib/types";
import { MacroBar } from "./MacroBar";

type Props = {
	totals: Macros;
	profile: Profile;
};

export function DailyMacroSummary({ totals, profile }: Props) {
	const calP = calPct(totals.cal, profile.target);
	const remaining = Math.max(0, profile.target - totals.cal);
	return (
		<section className="px-4 pt-4 sm:px-6">
			<div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
				<div className="flex items-end justify-between">
					<div>
						<span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
							Daily Intake
						</span>
						<div className="mt-0.5 flex items-baseline gap-1">
							<span className="text-3xl font-bold tabular-nums text-foreground sm:text-4xl">
								{totals.cal}
							</span>
							<span className="text-sm font-medium text-muted">
								/ {profile.target} kcal
							</span>
						</div>
					</div>
					<div className="text-right">
						<span className="block text-[10px] font-semibold uppercase tracking-wider text-muted">
							Remaining
						</span>
						<span className="text-lg font-bold tabular-nums text-[var(--accent)]">
							{remaining}
						</span>
					</div>
				</div>

				<div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-3">
					<div
						className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-500"
						style={{ width: `${calP}%` }}
					/>
				</div>

				<div className="mt-5 space-y-3.5">
					<MacroBar
						label="Protein"
						value={totals.P}
						target={profile.P}
						color="bg-protein"
					/>
					<MacroBar
						label="Carbs"
						value={totals.C}
						target={profile.C}
						color="bg-carbs"
					/>
					<MacroBar
						label="Fat"
						value={totals.F}
						target={profile.F}
						color="bg-fat"
					/>
				</div>
			</div>
		</section>
	);
}
