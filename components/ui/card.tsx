import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div
		ref={ref}
		className={cn(
			"rounded-2xl border border-border bg-surface text-foreground shadow-[0_1px_0_0_rgba(255,255,255,0.02)_inset]",
			className,
		)}
		{...props}
	/>
));
Card.displayName = "Card";

export { Card };
