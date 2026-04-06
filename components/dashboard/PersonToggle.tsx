"use client";

import { PROFILES } from "@/data/profiles";
import type { PersonKey } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
	value: PersonKey;
	onChange: (v: PersonKey) => void;
};

export function PersonToggle({ value, onChange }: Props) {
	return (
		<div
			role="tablist"
			aria-label="Select person"
			className="inline-flex rounded-full border border-border bg-surface-2 p-1"
		>
			{(Object.keys(PROFILES) as PersonKey[]).map((k) => {
				const p = PROFILES[k];
				const active = value === k;
				return (
					<button
						key={k}
						role="tab"
						aria-selected={active}
						onClick={() => onChange(k)}
						className={cn(
							"relative px-4 py-1.5 text-sm font-semibold rounded-full transition-all duration-200",
							active
								? "text-white shadow-sm"
								: "text-muted hover:text-foreground",
						)}
						style={active ? { backgroundColor: p.accent } : undefined}
					>
						{p.name}
					</button>
				);
			})}
		</div>
	);
}
