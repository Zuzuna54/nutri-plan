import type { StructuredIngredient, Unit } from "@/lib/types";

const FRACTION_MAP: Record<string, string> = {
	"0.25": "¼",
	"0.33": "⅓",
	"0.5": "½",
	"0.67": "⅔",
	"0.75": "¾",
};

/** Render a decimal as a user-friendly fraction when possible. */
export function formatQty(qty: number): string {
	if (qty === 0) return "0";
	if (Number.isInteger(qty)) return qty.toString();
	const whole = Math.floor(qty);
	const frac = +(qty - whole).toFixed(2);
	const fracStr = FRACTION_MAP[frac.toString()];
	if (fracStr) return whole === 0 ? fracStr : `${whole}${fracStr}`;
	return qty.toString();
}

/** Display a unit next to a quantity (no space for mass/volume, space otherwise). */
export function formatUnit(qty: number, unit: Unit): string {
	switch (unit) {
		case "g":
		case "ml":
			return `${formatQty(qty)}${unit}`;
		case "tbsp":
		case "tsp":
			return `${formatQty(qty)} ${unit}`;
		case "piece":
			return `${formatQty(qty)}`;
		case "slice":
			return `${formatQty(qty)} slice${qty === 1 ? "" : "s"}`;
		case "scoop":
			return `${formatQty(qty)} scoop${qty === 1 ? "" : "s"}`;
		case "clove":
			return `${formatQty(qty)} clove${qty === 1 ? "" : "s"}`;
		case "tin":
			return `${formatQty(qty)} tin${qty === 1 ? "" : "s"}`;
		case "cracker":
			return `${formatQty(qty)} cracker${qty === 1 ? "" : "s"}`;
		case "pinch":
			return `${formatQty(qty)} pinch`;
	}
}

/** Full display string for an ingredient: "80g rolled oats (diced)" */
export function formatIngredient(i: StructuredIngredient): string {
	const base = `${formatUnit(i.qty, i.unit)} ${i.item}`;
	return i.note ? `${base} (${i.note})` : base;
}

/** Aggregated totals get a richer display ("1.4 kg", "12 eggs"). */
export function formatAggregatedQty(qty: number, unit: Unit): string {
	if (unit === "g" && qty >= 1000)
		return `${(qty / 1000).toFixed(qty % 1000 === 0 ? 0 : 1)} kg`;
	if (unit === "ml" && qty >= 1000)
		return `${(qty / 1000).toFixed(qty % 1000 === 0 ? 0 : 1)} L`;
	return formatUnit(qty, unit);
}
