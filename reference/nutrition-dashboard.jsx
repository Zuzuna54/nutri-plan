import { useState } from "react";

// ═══════════════════════════════════════════════
// PROFILES
// ═══════════════════════════════════════════════
const PROFILES = {
	gio: {
		name: "Gio",
		h: 193,
		w: 115,
		ageEst: 33,
		bmr: 2196,
		tdee: 3400,
		target: 2950,
		deficit: 450,
		P: 225,
		C: 280,
		F: 100,
		goal: "Fat Loss · ~450 kcal deficit · Target ~15 kg in 60 days",
		workouts: "5×/week (building)",
		accent: "#3B82F6",
		accentDim: "rgba(59,130,246,0.15)",
	},
	zefyra: {
		name: "Zefyra",
		h: 176,
		w: 64,
		ageEst: 30,
		bmr: 1429,
		tdee: 1965,
		target: 1750,
		deficit: 215,
		P: 118,
		C: 185,
		F: 60,
		goal: "Recomp · Toning + belly fat loss · Slight deficit",
		workouts: "2–3×/week",
		accent: "#EC4899",
		accentDim: "rgba(236,72,153,0.15)",
	},
};

// ═══════════════════════════════════════════════
// BREAKFASTS
// ═══════════════════════════════════════════════
const BREAKFASTS = {
	B1: {
		name: "Overnight Oats Power Bowl",
		emoji: "🌾",
		prepTime: 5,
		cookTime: 0,
		prepNote: "Prep the night before",
		tags: ["No-cook", "High-fiber", "IF-friendly"],
		ingredients: {
			gio: [
				"80g rolled oats",
				"200g Greek yogurt (full-fat)",
				"1 tbsp chia seeds",
				"1 tbsp ground flaxseed",
				"100g mixed berries",
				"1 banana (sliced)",
				"1 tbsp almond butter",
				"Water or splash of milk to mix",
			],
			zefyra: [
				"55g rolled oats",
				"100g Greek yogurt (full-fat)",
				"1 tsp chia seeds",
				"1 tsp ground flaxseed",
				"80g mixed berries",
				"½ banana (sliced)",
			],
		},
		recipe: [
			"Night before: combine oats with enough water/milk to cover. Stir in chia seeds and flaxseed.",
			"Add Greek yogurt and mix well. Seal jar/container. Refrigerate overnight.",
			"Morning: top with mixed berries and banana slices.",
			"Add almond butter on top (Gio). Eat cold or let stand 10 min at room temp.",
			"Optional on high-training days (Gio): blend in ½ scoop whey before refrigerating.",
		],
		macros: {
			gio: { cal: 860, P: 37, C: 110, F: 32, sugar: 28 },
			zefyra: { cal: 430, P: 18, C: 65, F: 11, sugar: 18 },
		},
	},
	B2: {
		name: "Scrambled Eggs & Avocado Toast",
		emoji: "🥑",
		prepTime: 5,
		cookTime: 8,
		prepNote: "Quick hot breakfast",
		tags: ["High-protein", "Healthy fats", "Quick"],
		ingredients: {
			gio: [
				"4 free-range eggs",
				"2 slices whole grain bread",
				"½ avocado",
				"60g fresh spinach",
				"½ tsp unsalted butter",
				"Salt, pepper, lemon juice, smoked paprika",
			],
			zefyra: [
				"3 free-range eggs",
				"1 slice whole grain bread",
				"¼ avocado",
				"40g fresh spinach",
				"¼ tsp unsalted butter",
				"Salt, pepper, lemon juice",
			],
		},
		recipe: [
			"Toast the bread slices.",
			"Whisk eggs with a pinch of salt and pepper.",
			"Melt butter in non-stick pan over medium-low. Add eggs. Fold gently — pull off heat when still slightly wet.",
			"In same pan, wilt spinach with a splash of lemon juice, 1–2 min.",
			"Mash avocado with lemon + salt. Spread on toast.",
			"Top toast with eggs and spinach. Finish with smoked paprika.",
		],
		macros: {
			gio: { cal: 680, P: 35, C: 36, F: 38, sugar: 3 },
			zefyra: { cal: 420, P: 23, C: 23, F: 26, sugar: 2 },
		},
	},
	B3: {
		name: "Greek Yogurt Power Bowl",
		emoji: "🫙",
		prepTime: 5,
		cookTime: 0,
		prepNote: "Zero-cook, max protein",
		tags: ["No-cook", "Probiotic", "Quick"],
		ingredients: {
			gio: [
				"280g Greek yogurt (full-fat)",
				"55g low-sugar granola",
				"100g mixed berries",
				"20g walnuts (roughly chopped)",
				"1 tsp honey",
				"1 tbsp ground flaxseed",
			],
			zefyra: [
				"180g Greek yogurt (full-fat)",
				"35g low-sugar granola",
				"80g mixed berries",
				"10g walnuts",
				"1 tsp honey",
			],
		},
		recipe: [
			"Spoon yogurt into a wide bowl.",
			"Top with granola, then scatter berries and walnuts.",
			"Drizzle honey. Sprinkle flaxseed (Gio).",
			"Optional on training days: blend ½ scoop whey into yogurt before topping.",
		],
		macros: {
			gio: { cal: 755, P: 31, C: 74, F: 28, sugar: 30 },
			zefyra: { cal: 445, P: 20, C: 48, F: 17, sugar: 22 },
		},
	},
};

// ═══════════════════════════════════════════════
// LUNCHES
// ═══════════════════════════════════════════════
const LUNCHES = {
	L1: {
		name: "Tuna Power Bowl",
		emoji: "🐟",
		prepTime: 8,
		cookTime: 0,
		prepNote: "Pre-cook rice batch on Sunday",
		tags: ["High-protein", "No-cook", "Probiotic (kimchi)"],
		ingredients: {
			gio: [
				"2 tins tuna in spring water (240g drained)",
				"150g pre-cooked brown rice",
				"½ avocado (diced)",
				"100g cherry tomatoes (halved)",
				"½ cucumber (sliced)",
				"50g edamame (thawed)",
				"¼ red onion (sliced)",
				"60g kimchi",
				"2 tbsp yogonaise",
				"1 tbsp low-sodium soy sauce",
				"Lime juice, sesame seeds, spring onions",
			],
			zefyra: [
				"1 tin tuna in spring water (120g drained)",
				"100g pre-cooked brown rice",
				"¼ avocado (diced)",
				"80g cherry tomatoes",
				"¼ cucumber",
				"30g edamame",
				"50g kimchi",
				"1 tbsp yogonaise",
				"½ tbsp soy sauce",
				"Lime juice, sesame seeds",
			],
		},
		recipe: [
			"Base: warm or cold pre-cooked brown rice in a bowl.",
			"Flake drained tuna over the rice.",
			"Arrange avocado, tomatoes, cucumber, edamame, red onion, and kimchi in sections.",
			"Dressing: yogonaise + soy sauce + lime juice. Drizzle over.",
			"Garnish with sesame seeds and spring onions.",
		],
		macros: {
			gio: { cal: 780, P: 76, C: 66, F: 24, sugar: 5 },
			zefyra: { cal: 445, P: 41, C: 39, F: 12, sugar: 3 },
		},
	},
	L2: {
		name: "Chicken Feta Salad + Rye Crackers",
		emoji: "🥗",
		prepTime: 10,
		cookTime: 0,
		prepNote: "Use batch-cooked chicken",
		tags: ["Light", "High-protein", "Meal-prep friendly"],
		ingredients: {
			gio: [
				"190g cooked chicken breast (sliced/shredded)",
				"60g mixed salad leaves",
				"30g feta (crumbled)",
				"100g cherry tomatoes (halved)",
				"½ cucumber (diced)",
				"½ bell pepper (sliced)",
				"4 rye crackers",
				"1 tbsp extra virgin olive oil",
				"Lemon juice, dried oregano, salt, black pepper",
			],
			zefyra: [
				"130g cooked chicken breast",
				"60g mixed salad leaves",
				"20g feta (crumbled)",
				"80g cherry tomatoes",
				"½ cucumber",
				"3 rye crackers",
				"1 tbsp olive oil",
				"Lemon juice, oregano",
			],
		},
		recipe: [
			"Slice or shred pre-cooked chicken breast.",
			"Chop cucumber + bell pepper. Halve cherry tomatoes.",
			"Combine leaves, veg, and chicken in a large bowl.",
			"Dressing: olive oil + lemon juice + oregano + salt + pepper. Toss well.",
			"Top with crumbled feta. Serve with rye crackers on the side.",
		],
		macros: {
			gio: { cal: 755, P: 68, C: 42, F: 22, sugar: 4 },
			zefyra: { cal: 555, P: 38, C: 28, F: 18, sugar: 3 },
		},
	},
	L3: {
		name: "Cottage Cheese Veggie Dip Bowl",
		emoji: "🧀",
		prepTime: 8,
		cookTime: 0,
		prepNote: "Zero-cook, great for work",
		tags: ["No-cook", "Protein-packed", "Portable"],
		ingredients: {
			gio: [
				"200g cottage cheese",
				"80g hummus",
				"1 bell pepper (sticks)",
				"1 carrot (sticks)",
				"½ cucumber (halved)",
				"100g cherry tomatoes",
				"4 rye crackers",
				"20g walnuts",
				"Salt, black pepper",
			],
			zefyra: [
				"150g cottage cheese",
				"50g hummus",
				"½ bell pepper",
				"1 carrot",
				"¼ cucumber",
				"80g cherry tomatoes",
				"3 rye crackers",
			],
		},
		recipe: [
			"Spoon cottage cheese and hummus into separate sections of a wide container/bowl.",
			"Slice bell pepper and carrot into dippable sticks.",
			"Arrange veggies around dips for dunking.",
			"Place rye crackers and walnuts on the side.",
			"Top cottage cheese with cherry tomatoes and cracked black pepper.",
		],
		macros: {
			gio: { cal: 740, P: 43, C: 66, F: 28, sugar: 10 },
			zefyra: { cal: 415, P: 26, C: 38, F: 14, sugar: 7 },
		},
	},
};

// ═══════════════════════════════════════════════
// DINNERS
// ═══════════════════════════════════════════════
const DINNERS = {
	D1: {
		name: "Baked Salmon + Broccoli & Sweet Potato",
		emoji: "🍣",
		prepTime: 10,
		cookTime: 20,
		prepNote: "Air fryer",
		tags: ["Omega-3 rich", "Anti-inflammatory", "Nutrient-dense"],
		ingredients: {
			gio: [
				"220g salmon fillet",
				"300g broccoli (florets)",
				"200g sweet potato (2cm cubes)",
				"1 tbsp extra virgin olive oil",
				"2 garlic cloves (minced)",
				"½ lemon",
				"Smoked paprika, salt, pepper",
			],
			zefyra: [
				"150g salmon fillet",
				"200g broccoli (florets)",
				"150g sweet potato",
				"1 tbsp olive oil",
				"1 garlic clove",
				"½ lemon",
				"Smoked paprika, salt, pepper",
			],
		},
		recipe: [
			"Preheat air fryer to 200°C.",
			"Toss sweet potato cubes with ½ tbsp olive oil + smoked paprika + salt. Air fry 15 min, shaking halfway.",
			"Rub salmon with remaining olive oil, garlic, smoked paprika, salt, pepper.",
			"Add salmon + broccoli to air fryer. Cook 10–12 min until salmon flakes and broccoli edges crisp.",
			"Squeeze fresh lemon over everything. Plate and serve.",
		],
		macros: {
			gio: { cal: 710, P: 52, C: 54, F: 27, sugar: 12 },
			zefyra: { cal: 455, P: 35, C: 38, F: 18, sugar: 9 },
		},
	},
	D2: {
		name: "Chicken & Mushroom Soba Stir-fry",
		emoji: "🥢",
		prepTime: 12,
		cookTime: 12,
		prepNote: "Stovetop — high heat",
		tags: ["Asian-inspired", "Quick-cook", "High-protein"],
		ingredients: {
			gio: [
				"220g chicken breast (thinly sliced)",
				"80g dry soba noodles",
				"150g bok choy (quartered)",
				"150g mushrooms (sliced)",
				"30g cashews",
				"2 tbsp low-sodium soy sauce",
				"1 tbsp oyster sauce",
				"1 tbsp sesame oil",
				"2 garlic cloves (minced)",
				"½ tsp cornstarch",
				"Spring onions, sesame seeds",
			],
			zefyra: [
				"140g chicken breast (sliced)",
				"60g dry soba noodles",
				"100g bok choy",
				"100g mushrooms",
				"15g cashews",
				"1.5 tbsp soy sauce",
				"½ tbsp oyster sauce",
				"½ tbsp sesame oil",
				"1 garlic clove",
				"Spring onions, sesame seeds",
			],
		},
		recipe: [
			"Cook soba noodles 3–4 min per pack. Rinse under cold water immediately. Set aside.",
			"Sauce: mix soy sauce + oyster sauce + sesame oil + cornstarch in a small bowl.",
			"Heat pan on HIGH. Add chicken, cook 5–6 min without stirring until golden. Remove.",
			"Same pan: add garlic, bok choy, mushrooms. Stir-fry on high 4 min.",
			"Return chicken + noodles. Pour sauce over. Toss 2 min.",
			"Plate. Top with cashews, spring onions, sesame seeds.",
		],
		macros: {
			gio: { cal: 680, P: 56, C: 60, F: 20, sugar: 5 },
			zefyra: { cal: 440, P: 38, C: 44, F: 13, sugar: 4 },
		},
	},
	D3: {
		name: "Lean Beef & Lentil Bolognese",
		emoji: "🍝",
		prepTime: 10,
		cookTime: 20,
		prepNote: "Stovetop — 2 pans",
		tags: ["High-protein", "Comfort food", "Iron-rich"],
		ingredients: {
			gio: [
				"200g lean beef mince (5% fat)",
				"100g dry wholegrain pasta",
				"100g tinned lentils (drained)",
				"180ml passata",
				"¼ white onion (diced)",
				"2 garlic cloves (minced)",
				"½ tbsp olive oil",
				"15g parmesan (grated)",
				"Dried oregano, thyme, salt, pepper, fresh parsley",
			],
			zefyra: [
				"130g lean beef mince (5%)",
				"75g dry wholegrain pasta",
				"75g tinned lentils",
				"120ml passata",
				"¼ white onion",
				"1 garlic clove",
				"½ tbsp olive oil",
				"10g parmesan",
				"Herbs, salt, pepper",
			],
		},
		recipe: [
			"Boil salted water. Cook pasta per packet (10–12 min). Reserve 50ml pasta water before draining.",
			"Meanwhile, heat olive oil. Fry onion + garlic 3 min until soft.",
			"Add beef mince. Break up. Brown 5–6 min on medium-high.",
			"Add lentils + passata + oregano + thyme. Simmer 10 min.",
			"Add pasta water splash to loosen. Season.",
			"Serve sauce over pasta. Finish with parmesan and parsley.",
		],
		macros: {
			gio: { cal: 730, P: 62, C: 70, F: 20, sugar: 7 },
			zefyra: { cal: 500, P: 42, C: 52, F: 14, sugar: 5 },
		},
	},
	D4: {
		name: "Tuna Kimchi Brown Rice Bowl",
		emoji: "🌶️",
		prepTime: 8,
		cookTime: 0,
		prepNote: "Pre-cook rice batch on Sunday",
		tags: ["Probiotic boost", "No-cook assembly", "Quick"],
		ingredients: {
			gio: [
				"2 tins tuna (240g drained)",
				"160g pre-cooked brown rice",
				"80g kimchi",
				"80g edamame (thawed)",
				"½ cucumber (sliced)",
				"¼ red onion (sliced)",
				"2 tbsp yogonaise",
				"1 tbsp low-sodium soy sauce",
				"½ tbsp sesame oil",
				"Lime juice, sesame seeds, spring onions",
			],
			zefyra: [
				"1 tin tuna (120g drained)",
				"120g pre-cooked brown rice",
				"60g kimchi",
				"50g edamame",
				"¼ cucumber",
				"1 tbsp yogonaise",
				"½ tbsp soy sauce",
				"Lime juice, sesame seeds",
			],
		},
		recipe: [
			"Warm or use cold pre-cooked brown rice as base.",
			"Drain tuna. Slice cucumber and red onion. Thaw edamame.",
			"Build bowl: rice → tuna → kimchi → edamame → cucumber → red onion.",
			"Dressing: yogonaise + soy sauce + sesame oil + lime juice. Drizzle over.",
			"Garnish with sesame seeds and spring onions.",
		],
		macros: {
			gio: { cal: 690, P: 62, C: 64, F: 18, sugar: 4 },
			zefyra: { cal: 405, P: 34, C: 46, F: 8, sugar: 3 },
		},
	},
	D5: {
		name: "Tempeh Coconut Curry + Rice Noodles",
		emoji: "🌿",
		prepTime: 10,
		cookTime: 15,
		prepNote: "Stovetop",
		tags: ["Plant-based", "Anti-inflammatory", "Vegan"],
		ingredients: {
			gio: [
				"200g tempeh (sliced into strips)",
				"90g dry rice noodles",
				"200ml light coconut milk",
				"2 tbsp green/red curry paste",
				"100g broccoli (florets)",
				"100g bok choy",
				"80g edamame",
				"2 garlic cloves (minced)",
				"1 tbsp coconut oil",
				"Lime, fresh coriander, sesame seeds",
			],
			zefyra: [
				"150g tempeh (sliced)",
				"65g dry rice noodles",
				"150ml light coconut milk",
				"1.5 tbsp curry paste",
				"70g broccoli",
				"70g bok choy",
				"1 garlic clove",
				"1 tsp coconut oil",
				"Lime, coriander",
			],
		},
		recipe: [
			"Soak rice noodles in boiling water 5–6 min (or per pack). Drain and set aside.",
			"Pan-fry tempeh in coconut oil 3–4 min each side until golden. Remove.",
			"In same pan, fry curry paste + garlic 1 min until fragrant.",
			"Add coconut milk. Bring to gentle simmer. Add broccoli + bok choy. Cook 5 min.",
			"Add edamame + fried tempeh back. Cook 2 min.",
			"Add drained noodles, toss to coat. Squeeze lime. Garnish with coriander + sesame seeds.",
		],
		macros: {
			gio: { cal: 720, P: 40, C: 74, F: 30, sugar: 6 },
			zefyra: { cal: 495, P: 27, C: 54, F: 21, sugar: 4 },
		},
	},
	D6: {
		name: "Chicken Orzo + Mushrooms & Cream Cheese",
		emoji: "🍋",
		prepTime: 8,
		cookTime: 17,
		prepNote: "One-pan stovetop",
		tags: ["Creamy", "One-pan", "Comfort food"],
		ingredients: {
			gio: [
				"210g chicken breast (2cm cubes)",
				"120g dry orzo",
				"160g mushrooms (sliced)",
				"40g light cream cheese",
				"350ml low-salt chicken stock",
				"20g parmesan (grated)",
				"2 garlic cloves (minced)",
				"½ tbsp olive oil",
				"Dried thyme, fresh parsley, smoked paprika, salt, pepper",
			],
			zefyra: [
				"140g chicken breast",
				"85g dry orzo",
				"110g mushrooms",
				"25g light cream cheese",
				"250ml chicken stock",
				"10g parmesan",
				"1 garlic clove",
				"½ tbsp olive oil",
				"Thyme, parsley, salt, pepper",
			],
		},
		recipe: [
			"Season chicken with paprika, salt, pepper. Brown in olive oil 5–6 min until golden. Set aside.",
			"In same pan, fry garlic + mushrooms 4 min on medium-high.",
			"Add dry orzo. Toast 1 min, stirring.",
			"Pour in chicken stock. Bring to simmer. Cook 10–12 min, stirring frequently, until orzo is al dente.",
			"Reduce heat to low. Stir in cream cheese until melted. Return chicken.",
			"Add parmesan + thyme. Stir, season. Garnish with parsley.",
		],
		macros: {
			gio: { cal: 715, P: 60, C: 68, F: 20, sugar: 3 },
			zefyra: { cal: 475, P: 40, C: 50, F: 13, sugar: 2 },
		},
	},
	D7: {
		name: "Chickpea & Spinach Shakshuka",
		emoji: "🥚",
		prepTime: 8,
		cookTime: 15,
		prepNote: "One-pan stovetop — Sunday special",
		tags: ["Vegetarian", "Iron-rich", "One-pan"],
		ingredients: {
			gio: [
				"200g tinned chickpeas (drained, rinsed)",
				"3 free-range eggs",
				"160ml passata",
				"80g fresh spinach",
				"¼ white onion (diced)",
				"2 garlic cloves (minced)",
				"1 tbsp olive oil",
				"2 rye crackers",
				"Smoked paprika, ground cumin, chilli flakes, salt, pepper, fresh parsley",
			],
			zefyra: [
				"150g tinned chickpeas",
				"2 free-range eggs",
				"110ml passata",
				"60g spinach",
				"¼ onion (diced)",
				"1 garlic clove",
				"1 tbsp olive oil",
				"1 rye cracker",
				"Smoked paprika, cumin, parsley",
			],
		},
		recipe: [
			"Heat olive oil. Fry onion + garlic 3 min until softened.",
			"Add smoked paprika, cumin, chilli flakes. Stir and cook 1 min.",
			"Add chickpeas + passata. Stir well. Simmer 8 min.",
			"Add spinach, stir until wilted (1–2 min).",
			"Make 2–3 wells in the sauce. Crack an egg into each well.",
			"Cover with lid. Cook medium-low 5–7 min — whites set, yolks still soft.",
			"Garnish with parsley and chilli flakes. Serve with rye crackers.",
		],
		macros: {
			gio: { cal: 620, P: 34, C: 62, F: 26, sugar: 8 },
			zefyra: { cal: 405, P: 22, C: 46, F: 18, sugar: 6 },
		},
	},
};

// ═══════════════════════════════════════════════
// SNACKS
// ═══════════════════════════════════════════════
const SNACKS = {
	S1: {
		name: "Apple + Almond Butter",
		emoji: "🍎",
		prepTime: 2,
		cookTime: 0,
		prepNote: "Quick grab",
		tags: ["Fiber", "Healthy fat", "Quick"],
		ingredients: {
			gio: [
				"1 medium apple (sliced)",
				"1.5 tbsp natural almond or peanut butter",
			],
			zefyra: [
				"1 medium apple (sliced)",
				"1 tbsp natural almond or peanut butter",
			],
		},
		recipe: [
			"Slice apple into wedges.",
			"Serve alongside nut butter for dipping.",
		],
		macros: {
			gio: { cal: 230, P: 5, C: 28, F: 12, sugar: 19 },
			zefyra: { cal: 185, P: 4, C: 22, F: 9, sugar: 15 },
		},
	},
	S2: {
		name: "Rye Crackers + Hummus",
		emoji: "🫘",
		prepTime: 2,
		cookTime: 0,
		prepNote: "Quick",
		tags: ["Complex carbs", "Plant protein", "Portable"],
		ingredients: {
			gio: ["4 rye crackers", "60g hummus"],
			zefyra: ["3 rye crackers", "40g hummus"],
		},
		recipe: [
			"Arrange rye crackers on a plate.",
			"Serve with hummus for dipping. Optional: add cucumber slices.",
		],
		macros: {
			gio: { cal: 250, P: 7, C: 34, F: 9, sugar: 2 },
			zefyra: { cal: 180, P: 5, C: 24, F: 6, sugar: 1 },
		},
	},
	S3: {
		name: "Walnuts + Cottage Cheese",
		emoji: "🧠",
		prepTime: 2,
		cookTime: 0,
		prepNote: "High-protein quick snack",
		tags: ["High-protein", "Brain fats", "Omega-3"],
		ingredients: {
			gio: [
				"150g cottage cheese",
				"20g walnuts (roughly broken)",
				"Cracked black pepper",
			],
			zefyra: ["100g cottage cheese", "15g walnuts", "Cracked black pepper"],
		},
		recipe: [
			"Spoon cottage cheese into a bowl.",
			"Top with walnuts and cracked pepper.",
			"Optional: add a few cherry tomatoes.",
		],
		macros: {
			gio: { cal: 260, P: 20, C: 6, F: 18, sugar: 3 },
			zefyra: { cal: 195, P: 14, C: 5, F: 14, sugar: 2 },
		},
	},
	S4: {
		name: "Whey Protein Shake",
		emoji: "💪",
		prepTime: 2,
		cookTime: 0,
		prepNote: "Post-workout priority",
		tags: ["Post-workout", "Fast protein", "Muscle support"],
		ingredients: {
			gio: ["1 scoop whey protein (~25g protein)", "250–300ml cold water"],
			zefyra: ["½–1 scoop whey protein (~12–20g protein)", "200ml cold water"],
		},
		recipe: [
			"Add cold water to shaker first.",
			"Add whey powder. Seal and shake 20 seconds.",
			"Consume within 30 min post-workout, or use as snack when protein target needs a boost.",
		],
		macros: {
			gio: { cal: 130, P: 25, C: 3, F: 2, sugar: 1 },
			zefyra: { cal: 100, P: 20, C: 2, F: 1, sugar: 0 },
		},
	},
};

// ═══════════════════════════════════════════════
// 14-DAY SCHEDULE
// ═══════════════════════════════════════════════
const SCHEDULE = [
	{
		day: 1,
		week: "W1",
		wday: "Mon",
		b: "B1",
		l: "L1",
		d: "D1",
		s: "S1",
		workout: true,
	},
	{
		day: 2,
		week: "W1",
		wday: "Tue",
		b: "B2",
		l: "L2",
		d: "D2",
		s: "S4",
		workout: true,
	},
	{
		day: 3,
		week: "W1",
		wday: "Wed",
		b: "B3",
		l: "L3",
		d: "D3",
		s: "S2",
		workout: false,
	},
	{
		day: 4,
		week: "W1",
		wday: "Thu",
		b: "B1",
		l: "L1",
		d: "D4",
		s: "S3",
		workout: true,
	},
	{
		day: 5,
		week: "W1",
		wday: "Fri",
		b: "B2",
		l: "L2",
		d: "D5",
		s: "S4",
		workout: true,
	},
	{
		day: 6,
		week: "W1",
		wday: "Sat",
		b: "B3",
		l: "L3",
		d: "D6",
		s: "S1",
		workout: false,
	},
	{
		day: 7,
		week: "W1",
		wday: "Sun",
		b: "B1",
		l: "L2",
		d: "D7",
		s: "S2",
		workout: true,
		batch: true,
	},
	{
		day: 8,
		week: "W2",
		wday: "Mon",
		b: "B2",
		l: "L1",
		d: "D1",
		s: "S3",
		workout: true,
	},
	{
		day: 9,
		week: "W2",
		wday: "Tue",
		b: "B3",
		l: "L3",
		d: "D2",
		s: "S4",
		workout: true,
	},
	{
		day: 10,
		week: "W2",
		wday: "Wed",
		b: "B1",
		l: "L2",
		d: "D3",
		s: "S1",
		workout: false,
	},
	{
		day: 11,
		week: "W2",
		wday: "Thu",
		b: "B2",
		l: "L1",
		d: "D4",
		s: "S2",
		workout: true,
	},
	{
		day: 12,
		week: "W2",
		wday: "Fri",
		b: "B3",
		l: "L2",
		d: "D5",
		s: "S4",
		workout: true,
	},
	{
		day: 13,
		week: "W2",
		wday: "Sat",
		b: "B1",
		l: "L3",
		d: "D6",
		s: "S3",
		workout: false,
	},
	{
		day: 14,
		week: "W2",
		wday: "Sun",
		b: "B2",
		l: "L1",
		d: "D7",
		s: "S1",
		workout: true,
		batch: true,
	},
];

const SUPPLEMENTS = [
	{
		name: "Omega-3 (fish oil)",
		time: "With Meal 1 — 12 PM",
		note: "Fat-soluble, always take with food",
	},
	{
		name: "Multivitamin",
		time: "With Meal 1 — 12 PM",
		note: "With food to avoid nausea",
	},
	{
		name: "Vitamin D3",
		time: "With Meal 1 — 12 PM",
		note: "Fat-soluble, take with fatty meal",
	},
	{
		name: "Iron",
		time: "With Meal 2 — 3:30 PM",
		note: "Separate from calcium-rich food by 2h",
	},
	{
		name: "Creatine 5g",
		time: "Anytime (daily)",
		note: "Consistency > timing. Post-workout preferred",
	},
	{
		name: "Electrolytes",
		time: "Morning fasting window",
		note: "Fine to take during the fast",
	},
	{
		name: "Whey Protein",
		time: "Post-workout or as snack S4",
		note: "Counts toward daily protein total",
	},
];

// ═══════════════════════════════════════════════
// SUB-COMPONENTS
// ═══════════════════════════════════════════════

const MacroBar = ({ label, value, target, color }) => {
	const pct = Math.min(100, Math.round((value / target) * 100));
	return (
		<div style={{ marginBottom: 10 }}>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					marginBottom: 4,
					fontSize: 12,
				}}
			>
				<span style={{ color: "#9ca3af" }}>{label}</span>
				<span style={{ color: "#e5e7eb" }}>
					{value}g<span style={{ color: "#4b5563" }}> / {target}g</span>
					<span style={{ color: "#374151", fontSize: 10, marginLeft: 6 }}>
						({pct}%)
					</span>
				</span>
			</div>
			<div
				style={{
					background: "#1f2937",
					borderRadius: 4,
					height: 6,
					overflow: "hidden",
				}}
			>
				<div
					style={{
						width: `${pct}%`,
						background: color,
						height: "100%",
						borderRadius: 4,
						transition: "width 0.45s cubic-bezier(0.4,0,0.2,1)",
					}}
				/>
			</div>
		</div>
	);
};

const MealCard = ({ type, meal, person, isExpanded, onToggle }) => {
	if (!meal || !meal.macros || !meal.macros[person]) return null;
	const m = meal.macros[person];
	const typeInfo = {
		breakfast: { label: "Meal 1 · 12:00 PM", icon: "🌅" },
		lunch: { label: "Meal 2 · 3:30 PM", icon: "☀️" },
		dinner: { label: "Meal 3 · 7:30 PM", icon: "🌙" },
		snack: { label: "Snack · 5:00 PM", icon: "🍎" },
	}[type];
	const totalTime = (meal.prepTime || 0) + (meal.cookTime || 0);

	return (
		<div
			style={{
				background: "#111827",
				border: "1px solid #1f2937",
				borderRadius: 12,
				marginBottom: 8,
				overflow: "hidden",
				transition: "border-color 0.2s",
			}}
		>
			<div
				onClick={() => onToggle(type)}
				style={{ padding: "14px 16px", cursor: "pointer", userSelect: "none" }}
			>
				<div
					style={{
						display: "flex",
						alignItems: "flex-start",
						justifyContent: "space-between",
						gap: 12,
					}}
				>
					<div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
						<span style={{ fontSize: 28, lineHeight: 1, marginTop: 2 }}>
							{meal.emoji}
						</span>
						<div>
							<div
								style={{
									fontSize: 10,
									color: "#6b7280",
									textTransform: "uppercase",
									letterSpacing: "0.1em",
									marginBottom: 3,
								}}
							>
								{typeInfo.icon} {typeInfo.label}
							</div>
							<div
								style={{
									color: "#f9fafb",
									fontWeight: 700,
									fontSize: 14,
									lineHeight: 1.3,
								}}
							>
								{meal.name}
							</div>
							<div style={{ fontSize: 11, color: "#4b5563", marginTop: 3 }}>
								⏱ {totalTime} min
								{meal.prepNote ? (
									<span style={{ color: "#374151" }}> · {meal.prepNote}</span>
								) : null}
							</div>
						</div>
					</div>
					<div style={{ textAlign: "right", flexShrink: 0 }}>
						<div
							style={{
								fontSize: 22,
								fontWeight: 900,
								color: "#f9fafb",
								lineHeight: 1,
							}}
						>
							{m.cal}
						</div>
						<div style={{ fontSize: 10, color: "#6b7280", marginTop: 2 }}>
							kcal
						</div>
						<div
							style={{
								fontSize: 10,
								color: isExpanded ? "#60a5fa" : "#374151",
								marginTop: 4,
							}}
						>
							{isExpanded ? "▲ less" : "▼ more"}
						</div>
					</div>
				</div>
				{/* Macro pills */}
				<div
					style={{ display: "flex", gap: 5, marginTop: 10, flexWrap: "wrap" }}
				>
					{[
						{ l: "P", v: m.P, c: "#22d3ee" },
						{ l: "C", v: m.C, c: "#f59e0b" },
						{ l: "F", v: m.F, c: "#a78bfa" },
						{ l: "Sugar", v: m.sugar, c: "#fb7185" },
					].map(({ l, v, c }) =>
						v !== undefined ? (
							<span
								key={l}
								style={{
									background: "#0f1117",
									border: "1px solid #1f2937",
									borderRadius: 6,
									padding: "3px 8px",
									fontSize: 11,
								}}
							>
								<span style={{ color: c, fontWeight: 700 }}>{v}g</span>
								<span style={{ color: "#374151", marginLeft: 3 }}>{l}</span>
							</span>
						) : null,
					)}
				</div>
			</div>

			{/* Expanded */}
			{isExpanded && (
				<div
					style={{
						borderTop: "1px solid #1f2937",
						padding: 16,
						background: "#0d1117",
					}}
				>
					{meal.tags && (
						<div
							style={{
								display: "flex",
								gap: 5,
								flexWrap: "wrap",
								marginBottom: 14,
							}}
						>
							{meal.tags.map((t) => (
								<span
									key={t}
									style={{
										background: "#1f2937",
										border: "1px solid #374151",
										borderRadius: 999,
										padding: "2px 9px",
										fontSize: 10,
										color: "#9ca3af",
									}}
								>
									{t}
								</span>
							))}
						</div>
					)}
					{meal.ingredients && meal.ingredients[person] && (
						<div style={{ marginBottom: 16 }}>
							<div
								style={{
									fontSize: 10,
									fontWeight: 700,
									color: "#6b7280",
									textTransform: "uppercase",
									letterSpacing: "0.1em",
									marginBottom: 8,
								}}
							>
								🛒 Ingredients
							</div>
							<div
								style={{
									display: "grid",
									gridTemplateColumns: "1fr 1fr",
									gap: "4px 16px",
								}}
							>
								{meal.ingredients[person].map((ing, i) => (
									<div
										key={i}
										style={{
											display: "flex",
											alignItems: "flex-start",
											gap: 6,
											fontSize: 12.5,
											color: "#d1d5db",
										}}
									>
										<span
											style={{
												color: "#2d3748",
												fontSize: 9,
												marginTop: 3,
												flexShrink: 0,
											}}
										>
											◆
										</span>
										{ing}
									</div>
								))}
							</div>
						</div>
					)}
					{meal.recipe && (
						<div>
							<div
								style={{
									fontSize: 10,
									fontWeight: 700,
									color: "#6b7280",
									textTransform: "uppercase",
									letterSpacing: "0.1em",
									marginBottom: 8,
								}}
							>
								👨‍🍳 Recipe Steps
							</div>
							{meal.recipe.map((step, i) => (
								<div
									key={i}
									style={{ display: "flex", gap: 10, marginBottom: 8 }}
								>
									<div
										style={{
											minWidth: 22,
											height: 22,
											background: "#1f2937",
											borderRadius: "50%",
											display: "flex",
											alignItems: "center",
											justifyContent: "center",
											fontSize: 10,
											color: "#9ca3af",
											fontWeight: 700,
											flexShrink: 0,
										}}
									>
										{i + 1}
									</div>
									<p
										style={{
											color: "#d1d5db",
											fontSize: 13,
											margin: 0,
											lineHeight: 1.6,
										}}
									>
										{step}
									</p>
								</div>
							))}
						</div>
					)}
				</div>
			)}
		</div>
	);
};

// ═══════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════
export default function NutritionDashboard() {
	const [day, setDay] = useState(1);
	const [person, setPerson] = useState("gio");
	const [expanded, setExpanded] = useState(null);
	const [showSupps, setShowSupps] = useState(false);
	const [showGrocery, setShowGrocery] = useState(false);

	const sched = SCHEDULE[day - 1];
	const prof = PROFILES[person];
	const accent = prof.accent;

	const mealMap = {
		breakfast: BREAKFASTS[sched.b],
		lunch: LUNCHES[sched.l],
		dinner: DINNERS[sched.d],
		snack: SNACKS[sched.s],
	};

	const daily = Object.values(mealMap).reduce(
		(acc, m) => {
			const mx = m.macros[person];
			return {
				cal: acc.cal + mx.cal,
				P: acc.P + mx.P,
				C: acc.C + mx.C,
				F: acc.F + mx.F,
			};
		},
		{ cal: 0, P: 0, C: 0, F: 0 },
	);

	const calPct = Math.min(100, Math.round((daily.cal / prof.target) * 100));
	const toggleExpand = (key) => setExpanded(expanded === key ? null : key);

	const s = {
		page: {
			minHeight: "100vh",
			background: "#080b12",
			color: "#f9fafb",
			fontFamily: "'IBM Plex Sans', 'SF Pro Display', system-ui, sans-serif",
		},
	};

	return (
		<div style={s.page}>
			{/* ── HEADER ── */}
			<div
				style={{
					background: "linear-gradient(180deg,#0e1524 0%,#080b12 100%)",
					borderBottom: "1px solid #111827",
					padding: "18px 20px 14px",
				}}
			>
				<div style={{ maxWidth: 760, margin: "0 auto" }}>
					<div
						style={{
							display: "flex",
							alignItems: "center",
							gap: 8,
							marginBottom: 6,
						}}
					>
						<span
							style={{
								fontSize: 10,
								color: "#374151",
								textTransform: "uppercase",
								letterSpacing: "0.16em",
							}}
						>
							15:9 Intermittent Fasting Protocol
						</span>
						<span style={{ fontSize: 10, color: "#1f2937" }}>·</span>
						<span
							style={{
								fontSize: 10,
								color: "#374151",
								textTransform: "uppercase",
								letterSpacing: "0.12em",
							}}
						>
							2-Week Cycle
						</span>
					</div>
					<h1
						style={{
							margin: "0 0 4px",
							fontSize: 26,
							fontWeight: 900,
							letterSpacing: "-0.03em",
							background: `linear-gradient(135deg, #93c5fd 0%, ${accent} 60%, #c084fc 100%)`,
							WebkitBackgroundClip: "text",
							WebkitTextFillColor: "transparent",
						}}
					>
						Nutrition Dashboard
					</h1>
					<div style={{ fontSize: 12, color: "#374151" }}>
						3 meals + snack · Eating window 12:00–21:00 · All groceries from
						your list
					</div>

					{/* Person toggle */}
					<div style={{ display: "flex", gap: 8, marginTop: 14 }}>
						{[
							{ k: "gio", l: "💪  Gio", a: "#3B82F6" },
							{ k: "zefyra", l: "🌸  Zefyra", a: "#EC4899" },
						].map(({ k, l, a }) => (
							<button
								key={k}
								onClick={() => {
									setPerson(k);
									setExpanded(null);
								}}
								style={{
									padding: "8px 20px",
									borderRadius: 8,
									border: `1.5px solid ${person === k ? a : "#1f2937"}`,
									cursor: "pointer",
									fontSize: 13,
									fontWeight: 700,
									background: person === k ? a : "transparent",
									color: person === k ? "#fff" : "#6b7280",
									transition: "all 0.2s",
								}}
							>
								{l}
							</button>
						))}
					</div>
				</div>
			</div>

			{/* ── PROFILE STRIP ── */}
			<div
				style={{
					background: "#0e1524",
					borderBottom: "1px solid #111827",
					padding: "10px 20px",
				}}
			>
				<div
					style={{
						maxWidth: 760,
						margin: "0 auto",
						display: "flex",
						flexWrap: "wrap",
						gap: "14px 28px",
						alignItems: "center",
					}}
				>
					{[
						{
							l: "TARGET",
							v: `${prof.target.toLocaleString()} kcal`,
							c: accent,
						},
						{ l: "PROTEIN", v: `${prof.P}g`, c: "#22d3ee" },
						{ l: "CARBS", v: `${prof.C}g`, c: "#f59e0b" },
						{ l: "FAT", v: `${prof.F}g`, c: "#a78bfa" },
					].map(({ l, v, c }) => (
						<div key={l}>
							<div
								style={{
									fontSize: 9,
									color: "#374151",
									letterSpacing: "0.12em",
								}}
							>
								{l}
							</div>
							<div
								style={{
									fontSize: 17,
									fontWeight: 800,
									color: c,
									lineHeight: 1.2,
								}}
							>
								{v}
							</div>
						</div>
					))}
					<div style={{ flex: 1, textAlign: "right", minWidth: 160 }}>
						<div style={{ fontSize: 11, color: "#4b5563" }}>{prof.goal}</div>
						<div style={{ fontSize: 10, color: "#1f2937", marginTop: 2 }}>
							{prof.workouts} · {prof.h}cm · {prof.w}kg · age ~{prof.ageEst}
						</div>
					</div>
				</div>
			</div>

			{/* ── DAY NAVIGATOR ── */}
			<div
				style={{
					borderBottom: "1px solid #111827",
					padding: "12px 20px 10px",
					background: "#080b12",
					overflowX: "auto",
				}}
			>
				<div
					style={{
						display: "flex",
						gap: 4,
						minWidth: "max-content",
						maxWidth: 760,
						margin: "0 auto",
					}}
				>
					{SCHEDULE.map((s) => (
						<button
							key={s.day}
							onClick={() => {
								setDay(s.day);
								setExpanded(null);
							}}
							style={{
								position: "relative",
								padding: "7px 0",
								minWidth: 46,
								borderRadius: 8,
								border: `1px solid ${day === s.day ? accent : "#111827"}`,
								cursor: "pointer",
								fontSize: 11,
								fontWeight: 600,
								textAlign: "center",
								background: day === s.day ? accent : "#0e1524",
								color: day === s.day ? "#fff" : "#6b7280",
								transition: "all 0.15s",
							}}
						>
							<div
								style={{
									fontSize: 8,
									color: day === s.day ? "rgba(255,255,255,0.55)" : "#1f2937",
								}}
							>
								{s.week}
							</div>
							<div>{s.wday}</div>
							<div style={{ fontSize: 10 }}>{s.day}</div>
							{s.workout && (
								<div
									style={{
										position: "absolute",
										top: 3,
										right: 4,
										width: 5,
										height: 5,
										borderRadius: "50%",
										background: "#22c55e",
									}}
								/>
							)}
							{s.batch && (
								<div
									style={{
										position: "absolute",
										top: 3,
										left: 4,
										width: 5,
										height: 5,
										borderRadius: "50%",
										background: "#f59e0b",
									}}
								/>
							)}
						</button>
					))}
				</div>
				<div
					style={{
						display: "flex",
						gap: 16,
						marginTop: 7,
						fontSize: 10,
						color: "#374151",
						maxWidth: 760,
						margin: "6px auto 0",
						flexWrap: "wrap",
					}}
				>
					<span>🟢 Workout day</span>
					<span>🟡 Sunday batch prep</span>
					{sched.workout && (
						<span style={{ color: "#22c55e", fontWeight: 600 }}>
							⚡ Workout day — prioritise S4 protein shake
						</span>
					)}
					{sched.batch && (
						<span style={{ color: "#f59e0b", fontWeight: 600 }}>
							🥘 Batch prep: cook rice, roast chicken, hard-boil eggs
						</span>
					)}
				</div>
			</div>

			{/* ── MAIN CONTENT ── */}
			<div
				style={{ padding: "14px 20px 60px", maxWidth: 760, margin: "0 auto" }}
			>
				{/* ── FASTING TIMELINE ── */}
				<div
					style={{
						background: "#0e1524",
						border: "1px solid #111827",
						borderRadius: 12,
						padding: "14px 16px",
						marginBottom: 10,
					}}
				>
					<div
						style={{
							fontSize: 10,
							fontWeight: 700,
							color: "#4b5563",
							textTransform: "uppercase",
							letterSpacing: "0.1em",
							marginBottom: 14,
						}}
					>
						⏳ Daily Timeline — 15h Fast · 9h Eating Window
					</div>
					{/* Bar */}
					<div style={{ position: "relative", height: 20, marginBottom: 42 }}>
						<div
							style={{
								position: "absolute",
								top: 8,
								left: 0,
								right: 0,
								height: 4,
								background: "#1f2937",
								borderRadius: 2,
							}}
						/>
						{/* fasting: 0-50% (midnight to noon) */}
						<div
							style={{
								position: "absolute",
								top: 8,
								left: "87.5%",
								right: 0,
								height: 4,
								background: "#1f2937",
								borderRadius: "0 2px 2px 0",
							}}
						/>
						{/* eating window: 50% (noon) to 87.5% (9pm) */}
						<div
							style={{
								position: "absolute",
								top: 8,
								left: "50%",
								width: "37.5%",
								height: 4,
								background: "linear-gradient(90deg, #16a34a, #22c55e)",
								borderRadius: 2,
							}}
						/>
						{/* Markers */}
						{[
							{ l: "12am", p: 0 },
							{ l: "6am", p: 25 },
							{ l: "12pm\n🍽 OPEN", p: 50, hi: "#22c55e" },
							{ l: "3:30\nLunch", p: 64.5 },
							{ l: "5pm\nSnack", p: 70.8 },
							{ l: "7:30\nDinner", p: 81.25 },
							{ l: "9pm\n🚫 FAST", p: 87.5, hi: "#ef4444" },
							{ l: "12am", p: 100 },
						].map((m, i) => (
							<div
								key={i}
								style={{
									position: "absolute",
									left: `${m.p}%`,
									transform: "translateX(-50%)",
									top: 14,
								}}
							>
								<div
									style={{
										width: 1,
										height: 5,
										background: "#374151",
										margin: "0 auto",
									}}
								/>
								<div
									style={{
										fontSize: 8.5,
										color: m.hi || "#4b5563",
										marginTop: 3,
										textAlign: "center",
										whiteSpace: "pre-line",
										lineHeight: 1.3,
									}}
								>
									{m.l}
								</div>
							</div>
						))}
					</div>
					{/* Meal time summary */}
					<div
						style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}
					>
						{[
							{
								time: "12:00 PM",
								label: "🌅 Meal 1 — Break-fast",
								sub: mealMap.breakfast.name,
							},
							{
								time: "3:30 PM",
								label: "☀️ Meal 2 — Lunch",
								sub:
									mealMap.lunch.name +
									(person === "gio" ? " (Gio: may work-lunch separately)" : ""),
							},
							{
								time: "5:00 PM",
								label: "🍎 Snack",
								sub:
									mealMap.snack.name +
									(sched.workout
										? " · post-workout priority"
										: " · on hunger only"),
							},
							{
								time: "7:30 PM",
								label: "🌙 Meal 3 — Dinner",
								sub:
									mealMap.dinner.name +
									` (${(DINNERS[sched.d].prepTime || 0) + (DINNERS[sched.d].cookTime || 0)} min cook)`,
							},
							{
								time: "9:00 PM",
								label: "⏰ Eating window closes",
								sub: "15h fast begins → until 12 PM tomorrow",
							},
						].map((item, i) => (
							<div
								key={i}
								style={{
									background: "#080b12",
									border: "1px solid #111827",
									borderRadius: 8,
									padding: "8px 10px",
								}}
							>
								<div style={{ fontSize: 10, color: "#374151" }}>
									{item.time}
								</div>
								<div
									style={{
										fontSize: 12,
										color: "#9ca3af",
										fontWeight: 600,
										marginTop: 1,
									}}
								>
									{item.label}
								</div>
								<div style={{ fontSize: 10, color: "#374151", marginTop: 2 }}>
									{item.sub}
								</div>
							</div>
						))}
					</div>
				</div>

				{/* ── DAILY MACRO SUMMARY ── */}
				<div
					style={{
						background: "#0e1524",
						border: `1px solid ${accent}25`,
						borderRadius: 12,
						padding: "14px 16px",
						marginBottom: 10,
					}}
				>
					<div
						style={{
							display: "flex",
							justifyContent: "space-between",
							alignItems: "baseline",
							marginBottom: 10,
						}}
					>
						<div
							style={{
								fontSize: 10,
								fontWeight: 700,
								color: "#4b5563",
								textTransform: "uppercase",
								letterSpacing: "0.1em",
							}}
						>
							Day {day} Totals — {prof.name}
						</div>
						<div>
							<span
								style={{
									fontSize: 28,
									fontWeight: 900,
									color: accent,
									lineHeight: 1,
								}}
							>
								{daily.cal}
							</span>
							<span style={{ fontSize: 12, color: "#4b5563" }}>
								{" "}
								/ {prof.target} kcal ({calPct}%)
							</span>
						</div>
					</div>
					{/* Calorie bar */}
					<div
						style={{
							background: "#111827",
							borderRadius: 6,
							height: 10,
							marginBottom: 14,
							overflow: "hidden",
						}}
					>
						<div
							style={{
								width: `${calPct}%`,
								background: `linear-gradient(90deg, ${accent}cc, ${accent})`,
								height: "100%",
								borderRadius: 6,
								transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)",
							}}
						/>
					</div>
					<MacroBar
						label="🥩 Protein"
						value={daily.P}
						target={prof.P}
						color="#22d3ee"
					/>
					<MacroBar
						label="🌾 Carbohydrates"
						value={daily.C}
						target={prof.C}
						color="#f59e0b"
					/>
					<MacroBar
						label="🫒 Fat"
						value={daily.F}
						target={prof.F}
						color="#a78bfa"
					/>
					<div
						style={{
							marginTop: 10,
							paddingTop: 8,
							borderTop: "1px solid #111827",
							fontSize: 11,
							color: "#374151",
						}}
					>
						Est. deficit:{" "}
						<span style={{ color: "#4b5563" }}>
							~{Math.max(0, prof.tdee - daily.cal)} kcal
						</span>
						&nbsp;·&nbsp;TDEE:{" "}
						<span style={{ color: "#4b5563" }}>
							{prof.tdee.toLocaleString()} kcal
						</span>
						&nbsp;·&nbsp;BMR:{" "}
						<span style={{ color: "#4b5563" }}>
							{prof.bmr.toLocaleString()} kcal
						</span>
					</div>
				</div>

				{/* ── MEAL CARDS ── */}
				{Object.entries(mealMap).map(([type, meal]) => (
					<MealCard
						key={type}
						type={type}
						meal={meal}
						person={person}
						isExpanded={expanded === type}
						onToggle={toggleExpand}
					/>
				))}

				{/* ── SUPPLEMENTS ── */}
				<div
					style={{
						background: "#0e1524",
						border: "1px solid #111827",
						borderRadius: 12,
						marginTop: 4,
						overflow: "hidden",
					}}
				>
					<div
						onClick={() => setShowSupps(!showSupps)}
						style={{
							padding: "12px 16px",
							cursor: "pointer",
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
						}}
					>
						<div
							style={{
								fontSize: 10,
								fontWeight: 700,
								color: "#4b5563",
								textTransform: "uppercase",
								letterSpacing: "0.1em",
							}}
						>
							💊 Daily Supplements — Both
						</div>
						<span style={{ fontSize: 10, color: "#374151" }}>
							{showSupps ? "▲ hide" : "▼ show"}
						</span>
					</div>
					{showSupps && (
						<div style={{ borderTop: "1px solid #111827", padding: 16 }}>
							<div
								style={{
									display: "grid",
									gridTemplateColumns: "1fr 1fr",
									gap: 6,
								}}
							>
								{SUPPLEMENTS.map((s, i) => (
									<div
										key={i}
										style={{
											background: "#080b12",
											border: "1px solid #111827",
											borderRadius: 8,
											padding: "8px 10px",
										}}
									>
										<div
											style={{
												color: "#e5e7eb",
												fontSize: 12,
												fontWeight: 700,
											}}
										>
											{s.name}
										</div>
										<div
											style={{ color: "#4b5563", fontSize: 11, marginTop: 2 }}
										>
											⏰ {s.time}
										</div>
										<div
											style={{ color: "#374151", fontSize: 10, marginTop: 1 }}
										>
											{s.note}
										</div>
									</div>
								))}
							</div>
						</div>
					)}
				</div>

				{/* ── WEEKLY GROCERY GUIDE ── */}
				<div
					style={{
						background: "#0e1524",
						border: "1px solid #f59e0b20",
						borderRadius: 12,
						marginTop: 8,
						overflow: "hidden",
					}}
				>
					<div
						onClick={() => setShowGrocery(!showGrocery)}
						style={{
							padding: "12px 16px",
							cursor: "pointer",
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
						}}
					>
						<div
							style={{
								fontSize: 10,
								fontWeight: 700,
								color: "#d97706",
								textTransform: "uppercase",
								letterSpacing: "0.1em",
							}}
						>
							🛒 Weekly Grocery Guide — 2 People
						</div>
						<span style={{ fontSize: 10, color: "#374151" }}>
							{showGrocery ? "▲ hide" : "▼ show"}
						</span>
					</div>
					{showGrocery && (
						<div style={{ borderTop: "1px solid #111827", padding: 16 }}>
							<div
								style={{
									display: "grid",
									gridTemplateColumns: "1fr",
									gap: 6,
									fontSize: 12,
								}}
							>
								{[
									{
										cat: "🥩 Proteins",
										items:
											"~1.4kg chicken breast · 8–9 tins tuna (120g each) · 12 free-range eggs · 500g Greek yogurt · 300g cottage cheese · 200g salmon (fresh or frozen)",
									},
									{
										cat: "🍚 Carbs",
										items:
											"500g brown rice (dry) · 150g soba noodles · 120g dry orzo · 150g wholegrain pasta · 300g rolled oats · 1 loaf whole grain bread · 1 pack rye crackers",
									},
									{
										cat: "🥦 Veg & Fruit",
										items:
											"500g broccoli · 200g bok choy · 300g mushrooms · 200g spinach · 200g cherry tomatoes · 3 cucumbers · 4 bell peppers · 2 carrots · 4 apples · 4 bananas · 4–5 avocados · 2 red onions · 1 white onion · 2 lemons · 2 limes",
									},
									{
										cat: "🧀 Fats & Extras",
										items:
											"80g hummus · 40g almond or peanut butter · 20g walnuts · 20g cashews · 30g feta · 1 small jar yogonaise · 200ml light coconut milk · 400ml passata (if D3 or D7 in week)",
									},
									{
										cat: "🫙 Pantry (check stock)",
										items:
											"Low-sodium soy sauce · oyster sauce · sesame oil · olive oil · curry paste · smoked paprika · oregano · thyme · garlic · honey · cornstarch · chia seeds · ground flaxseed · kimchi · edamame (frozen)",
									},
								].map(({ cat, items }, i) => (
									<div
										key={i}
										style={{
											background: "#080b12",
											border: "1px solid #111827",
											borderRadius: 8,
											padding: "8px 12px",
										}}
									>
										<div
											style={{
												color: "#e5e7eb",
												fontWeight: 700,
												marginBottom: 3,
											}}
										>
											{cat}
										</div>
										<div style={{ color: "#6b7280", lineHeight: 1.7 }}>
											{items}
										</div>
									</div>
								))}
							</div>
						</div>
					)}
				</div>

				{/* ── FOOTER NOTES ── */}
				<div
					style={{
						marginTop: 16,
						padding: "12px 14px",
						background: "#0a0f1a",
						border: "1px solid #111827",
						borderRadius: 8,
						fontSize: 11,
						color: "#374151",
						lineHeight: 1.75,
					}}
				>
					<strong style={{ color: "#4b5563" }}>ℹ️ Notes</strong> — Macro values
					are estimates based on standard nutritional databases; actual values
					vary by brand. Ages estimated (Gio ~33, Zefyra ~30) — provide exact
					ages for precise TDEE. Gio's plan creates a ~700–1000 kcal deficit vs
					TDEE, targeting ~8–12 kg loss over 60 days (safe for his weight).
					Zefyra's plan creates a ~350–500 kcal deficit — ideal for recomp
					without muscle loss. Supplement doses: consult a healthcare provider
					for personalized advice.
				</div>
			</div>
		</div>
	);
}
