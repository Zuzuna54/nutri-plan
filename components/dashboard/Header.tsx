"use client";

import { ShoppingBasket } from "lucide-react";
import Link from "next/link";
import type { PersonKey } from "@/lib/types";
import { PersonToggle } from "./PersonToggle";

type Props = {
	person: PersonKey;
	onPersonChange: (p: PersonKey) => void;
};

export function Header({ person, onPersonChange }: Props) {
	return (
		<header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
			<div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
				<div className="flex min-w-0 flex-col">
					<h1 className="truncate text-lg font-bold tracking-tight sm:text-xl">
						Nutri Plan
					</h1>
					<p className="truncate text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
						14:10 IF · 2-week cycle
					</p>
				</div>
				<div className="flex items-center gap-2">
					<PersonToggle value={person} onChange={onPersonChange} />
					<Link
						href="/shopping"
						aria-label="Shopping list"
						className="hidden h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-2 text-muted transition hover:text-foreground sm:inline-flex"
					>
						<ShoppingBasket className="h-4 w-4" />
					</Link>
				</div>
			</div>
		</header>
	);
}
