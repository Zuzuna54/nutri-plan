"use client";

import { CalendarDays, ChefHat, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const ITEMS = [
	{ href: "/dashboard", label: "Plan", icon: CalendarDays },
	{ href: "/prep", label: "Prep", icon: ChefHat },
	{ href: "/shopping", label: "Shopping", icon: ShoppingBasket },
];

export function BottomNav() {
	const path = usePathname();
	return (
		<nav
			aria-label="Primary"
			className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl sm:hidden"
		>
			<ul className="mx-auto flex max-w-2xl items-stretch justify-around px-2">
				{ITEMS.map((it) => {
					const active =
						path === it.href || (it.href === "/dashboard" && path === "/");
					const Icon = it.icon;
					return (
						<li key={it.href} className="flex-1">
							<Link
								href={it.href}
								className={cn(
									"flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-semibold uppercase tracking-wider transition",
									active ? "text-[var(--accent)]" : "text-muted-2",
								)}
							>
								<Icon className="h-5 w-5" strokeWidth={active ? 2.5 : 2} />
								<span>{it.label}</span>
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
