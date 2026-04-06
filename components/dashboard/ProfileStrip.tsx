import type { Profile } from "@/lib/types";

type Stat = { label: string; value: string; color?: string };

export function ProfileStrip({ profile }: { profile: Profile }) {
	const stats: Stat[] = [
		{ label: "Target", value: `${profile.target} kcal` },
		{ label: "Protein", value: `${profile.P}g`, color: "text-protein" },
		{ label: "Carbs", value: `${profile.C}g`, color: "text-carbs" },
		{ label: "Fat", value: `${profile.F}g`, color: "text-fat" },
	];

	return (
		<section className="px-4 pt-4 sm:px-6">
			<div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
				<div className="grid grid-cols-4 gap-3 sm:gap-4">
					{stats.map((s) => (
						<div key={s.label} className="flex flex-col">
							<span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
								{s.label}
							</span>
							<span
								className={`mt-1 text-lg font-bold leading-tight sm:text-xl ${
									s.color ?? ""
								}`}
							>
								{s.value}
							</span>
						</div>
					))}
				</div>
				<div className="mt-4 space-y-1 border-t border-border pt-3 text-[12px] leading-relaxed text-muted">
					<p className="text-foreground/90">{profile.goal}</p>
					<p>
						{profile.workouts} · {profile.h}cm · {profile.w}kg · ~
						{profile.ageEst}y
					</p>
					<p className="text-[11px]">
						BMR {profile.bmr} · TDEE {profile.tdee} · Deficit ~{profile.deficit}{" "}
						kcal
					</p>
				</div>
			</div>
		</section>
	);
}
