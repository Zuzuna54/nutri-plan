import { pct } from "@/lib/calc";
import { cn } from "@/lib/utils";

type Props = {
	label: string;
	value: number;
	target: number;
	color: string; // tailwind color token e.g. "bg-protein"
};

export function MacroBar({ label, value, target, color }: Props) {
	const p = pct(value, target);
	return (
		<div>
			<div className="mb-1 flex items-baseline justify-between">
				<span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
					{label}
				</span>
				<span className="text-[12px] font-semibold tabular-nums">
					<span className="text-foreground">{value}</span>
					<span className="text-muted-2"> / {target}g</span>
					<span className="ml-1 text-muted-2">({p}%)</span>
				</span>
			</div>
			<div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
				<div
					className={cn(
						"h-full rounded-full transition-[width] duration-500",
						color,
					)}
					style={{ width: `${p}%` }}
				/>
			</div>
		</div>
	);
}
