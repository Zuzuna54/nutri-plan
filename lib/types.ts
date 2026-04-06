export type PersonKey = "gio" | "zefyra";

export type Macros = {
	cal: number;
	P: number;
	C: number;
	F: number;
	sugar?: number;
};

export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

// Canonical units for aggregation. Pieces/slices/scoops are non-fungible with mass/volume.
export type Unit =
	| "g"
	| "ml"
	| "tbsp"
	| "tsp"
	| "piece"
	| "slice"
	| "scoop"
	| "clove"
	| "tin"
	| "cracker"
	| "pinch";

export type StructuredIngredient = {
	/** Quantity in the listed unit. Supports halves (0.5), quarters (0.25). */
	qty: number;
	unit: Unit;
	/** Display name of the ingredient, e.g. "rolled oats". */
	item: string;
	/** FK into data/groceries.ts — every ingredient that hits the shopping list points here. */
	groceryId: string;
	/** Prep note: "diced", "drained", "thinly sliced". */
	note?: string;
	/** Excluded from weekly grocery aggregation (e.g. water, leftover batch item). */
	skipGrocery?: boolean;
};

export type Meal = {
	code: string; // B1, L2, D5, S3, ...
	name: string;
	emoji: string;
	prepTime: number; // minutes
	cookTime: number; // minutes
	prepNote?: string;
	tags: string[];
	ingredients: Record<PersonKey, StructuredIngredient[]>;
	/** Free-form seasoning notes, not aggregated into groceries. */
	seasoning?: string[];
	/** Explicit prep-ahead tasks for auto-derived batch planning (e.g. "Pre-cook 500g brown rice"). */
	prepAhead?: string[];
	recipe: string[];
	macros: Record<PersonKey, Macros>;
};

export type WeekDay = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export type Profile = {
	key: PersonKey;
	name: string;
	h: number;
	w: number;
	ageEst: number;
	bmr: number;
	tdee: number;
	target: number;
	deficit: number;
	P: number;
	C: number;
	F: number;
	goal: string;
	workouts: string;
	/** Source of truth for which weekdays this person trains on. */
	workoutWdays: WeekDay[];
	accent: string;
	accentDim: string;
};

export type ScheduleDay = {
	day: number;
	week: "W1" | "W2";
	wday: WeekDay;
	b: string;
	l: string;
	d: string;
	s: string;
	/** Sunday batch-prep day flag (independent of workouts). */
	batch: boolean;
};

/**
 * Where a supplement attaches in the day. The actual clock hour is resolved at
 * render time from MEAL_EVENTS or the explicit `hour` field — never hardcoded.
 *  - "meal":         taken with one of the 4 daily eating events
 *  - "fasting":      taken during the fasting window (e.g. electrolytes pre-eat)
 *  - "post-workout": taken at the snack slot, only on workout days
 *  - "anytime":      flexible — pinned to a default hour for visualization
 */
export type SupplementAnchor =
	| { type: "meal"; meal: MealType }
	| { type: "fasting"; hour: number }
	| { type: "post-workout" }
	| { type: "anytime"; hour: number };

/** Unit of measurement for a supplement dose, used both for display and aggregation. */
export type SupplementUnit = "capsule" | "tablet" | "scoop" | "g" | "sachet";

export type SupplementDose = {
	unit: SupplementUnit;
	/** Quantity in `unit` per single use, per person. */
	perUse: Record<PersonKey, number>;
};

export type Supplement = {
	id: string;
	name: string;
	/** Structured dose for shopping aggregation. */
	dose: SupplementDose;
	/** Human-readable dose label shown in the UI (e.g. "2 capsules", "5 g"). */
	doseLabel: string;
	anchor: SupplementAnchor;
	reason: string;
	/** Show on workout days only (e.g. post-workout whey). */
	workoutDayOnly?: boolean;
};

/**
 * Auto-derived batch-prep item. One entry per groceryId per week. Quantities
 * are summed from every meal-ingredient marked `skipGrocery: true`.
 */
export type BatchPrepItem = {
	id: string; // `${weekNum}-${groceryId}` so checkbox state is per-week
	groceryId: string;
	groceryName: string;
	unit: Unit;
	totalGio: number;
	totalZefyra: number;
	totalCombined: number;
	displayCombined: string;
	displayGio: string;
	displayZefyra: string;
	/** Meals in this week that consume this batched item, with per-person qty. */
	consumedBy: Array<{
		mealCode: string;
		mealName: string;
		emoji: string;
		gio: number;
		zefyra: number;
	}>;
};

/** Aggregated need for one supplement over a date range — used by /shopping. */
export type SupplementUsage = {
	id: string;
	name: string;
	unit: SupplementUnit;
	total: number;
	doseLabel: string;
	/** Number of "use events" the total represents (helps explain the math). */
	uses: number;
	/** "daily" / "workout days only" / "fasting window" — for context badges. */
	contextLabel: string;
};

/** Supplement after its anchor has been resolved against a specific day. */
export type ResolvedSupplement = Supplement & {
	hour: number;
	context: string; // "with breakfast", "fasting window", "post-workout", "anytime"
	skippedReason?: string; // set if filtered out (e.g. workoutDayOnly on a rest day)
};

export type GroceryItem = {
	id: string;
	name: string;
	/** Canonical unit for aggregation. Non-fungible units like "piece" or "tin" are summed as-is. */
	unit: Unit;
	/** Fallback display for pantry items that are hard to quantify precisely (e.g. "1 bottle"). */
	displayQty?: string;
};

export type GroceryCategory = {
	category: string;
	emoji: string;
	items: GroceryItem[];
};

export type MealMap = Record<MealType, Meal>;

/** Result of summing one grocery across the whole 14-day cycle for both people. */
export type AggregatedGrocery = {
	id: string;
	name: string;
	unit: Unit;
	total: number; // summed quantity
	displayQty: string; // formatted for UI ("1.4 kg", "12 pieces")
	usedInMeals: string[]; // list of meal codes that reference it
	mealCount: number; // total meal-slots it appears in across 14 days
};
