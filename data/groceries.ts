import type { GroceryCategory } from "@/lib/types";

// Canonical grocery catalog. Every StructuredIngredient.groceryId MUST reference
// an `id` defined here. Aggregation sums each item in its listed `unit`.

export const GROCERIES: GroceryCategory[] = [
	{
		category: "Proteins",
		emoji: "🥩",
		items: [
			{ id: "p-chicken", name: "Chicken breast", unit: "g" },
			{ id: "p-tuna", name: "Tuna in spring water", unit: "tin" },
			{ id: "p-eggs", name: "Free-range eggs", unit: "piece" },
			{ id: "p-greek-yogurt", name: "Greek yogurt (full-fat)", unit: "g" },
			{ id: "p-cottage", name: "Cottage cheese", unit: "g" },
			{ id: "p-salmon", name: "Salmon fillet", unit: "g" },
			{ id: "p-tempeh", name: "Tempeh", unit: "g" },
			{ id: "p-beef", name: "Lean beef mince (5% fat)", unit: "g" },
			{ id: "p-whey", name: "Whey protein", unit: "scoop" },
		],
	},
	{
		category: "Carbs",
		emoji: "🌾",
		items: [
			{ id: "c-rice", name: "Brown rice (dry)", unit: "g" },
			{ id: "c-soba", name: "Soba noodles (dry)", unit: "g" },
			{ id: "c-orzo", name: "Orzo (dry)", unit: "g" },
			{ id: "c-pasta", name: "Wholegrain pasta (dry)", unit: "g" },
			{ id: "c-oats", name: "Rolled oats", unit: "g" },
			{ id: "c-bread", name: "Whole grain bread", unit: "slice" },
			{ id: "c-rye", name: "Rye crackers", unit: "cracker" },
			{ id: "c-rice-noodles", name: "Rice noodles (dry)", unit: "g" },
			{ id: "c-sweet-potato", name: "Sweet potato", unit: "g" },
		],
	},
	{
		category: "Produce",
		emoji: "🥬",
		items: [
			{ id: "v-broccoli", name: "Broccoli", unit: "g" },
			{ id: "v-bok-choy", name: "Bok choy", unit: "g" },
			{ id: "v-mushrooms", name: "Mushrooms", unit: "g" },
			{ id: "v-spinach", name: "Fresh spinach", unit: "g" },
			{ id: "v-cherry-tom", name: "Cherry tomatoes", unit: "g" },
			{ id: "v-cucumber", name: "Cucumbers", unit: "piece" },
			{ id: "v-bell", name: "Bell peppers", unit: "piece" },
			{ id: "v-carrot", name: "Carrots", unit: "piece" },
			{ id: "v-apple", name: "Apples", unit: "piece" },
			{ id: "v-banana", name: "Bananas", unit: "piece" },
			{ id: "v-avocado", name: "Avocados", unit: "piece" },
			{ id: "v-red-onion", name: "Red onions", unit: "piece" },
			{ id: "v-white-onion", name: "White onion", unit: "piece" },
			{ id: "v-garlic", name: "Garlic (cloves)", unit: "clove" },
			{ id: "v-lemon", name: "Lemons", unit: "piece" },
			{ id: "v-lime", name: "Limes", unit: "piece" },
			{ id: "v-berries", name: "Mixed berries", unit: "g" },
			{ id: "v-salad-leaves", name: "Mixed salad leaves", unit: "g" },
			{ id: "v-edamame", name: "Edamame (frozen)", unit: "g" },
			{ id: "v-kimchi", name: "Kimchi", unit: "g" },
			{
				id: "v-herbs",
				name: "Fresh herbs (parsley, spring onion, coriander)",
				unit: "g",
				displayQty: "small bunches",
			},
		],
	},
	{
		category: "Fats & Dairy",
		emoji: "🥑",
		items: [
			{ id: "f-hummus", name: "Hummus", unit: "g" },
			{ id: "f-nut-butter", name: "Almond / peanut butter", unit: "tbsp" },
			{ id: "f-walnuts", name: "Walnuts", unit: "g" },
			{ id: "f-cashews", name: "Cashews", unit: "g" },
			{ id: "f-feta", name: "Feta cheese", unit: "g" },
			{
				id: "f-yogonaise",
				name: "Yogonaise",
				unit: "tbsp",
				displayQty: "1 jar",
			},
			{ id: "f-coconut-milk", name: "Light coconut milk", unit: "ml" },
			{ id: "f-passata", name: "Passata", unit: "ml" },
			{ id: "f-cream-cheese", name: "Light cream cheese", unit: "g" },
			{ id: "f-parmesan", name: "Parmesan", unit: "g" },
			{ id: "f-granola", name: "Low-sugar granola", unit: "g" },
			{ id: "f-butter", name: "Unsalted butter", unit: "tsp" },
		],
	},
	{
		category: "Pantry (check stock)",
		emoji: "🧂",
		items: [
			{ id: "pt-soy", name: "Low-sodium soy sauce", unit: "tbsp" },
			{ id: "pt-oyster", name: "Oyster sauce", unit: "tbsp" },
			{ id: "pt-sesame-oil", name: "Sesame oil", unit: "tbsp" },
			{ id: "pt-olive-oil", name: "Olive oil", unit: "tbsp" },
			{ id: "pt-coconut-oil", name: "Coconut oil", unit: "tbsp" },
			{ id: "pt-paprika", name: "Smoked paprika", unit: "tsp" },
			{ id: "pt-oregano", name: "Dried oregano", unit: "tsp" },
			{ id: "pt-thyme", name: "Dried thyme", unit: "tsp" },
			{ id: "pt-cumin", name: "Ground cumin", unit: "tsp" },
			{ id: "pt-chilli", name: "Chilli flakes", unit: "tsp" },
			{ id: "pt-honey", name: "Honey", unit: "tsp" },
			{ id: "pt-cornstarch", name: "Cornstarch", unit: "tsp" },
			{ id: "pt-curry-paste", name: "Curry paste (green/red)", unit: "tbsp" },
			{ id: "pt-chia", name: "Chia seeds", unit: "tbsp" },
			{ id: "pt-flax", name: "Ground flaxseed", unit: "tbsp" },
			{ id: "pt-sesame-seed", name: "Sesame seeds", unit: "tsp" },
			{ id: "pt-stock", name: "Low-salt chicken stock", unit: "ml" },
			{ id: "pt-chickpeas", name: "Tinned chickpeas", unit: "g" },
			{ id: "pt-lentils", name: "Tinned lentils", unit: "g" },
		],
	},
];

/** Flat lookup by id — built once at module load. */
export const GROCERY_BY_ID: Record<
	string,
	{ cat: string; name: string; unit: string }
> = GROCERIES.reduce(
	(acc, cat) => {
		for (const it of cat.items) {
			acc[it.id] = { cat: cat.category, name: it.name, unit: it.unit };
		}
		return acc;
	},
	{} as Record<string, { cat: string; name: string; unit: string }>,
);

export const TOTAL_GROCERY_ITEMS = GROCERIES.reduce(
	(acc, cat) => acc + cat.items.length,
	0,
);
