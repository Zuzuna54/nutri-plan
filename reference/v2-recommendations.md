# Nutri-Plan v2 — Final Recommendations

> Synthesised from: cycle 1 real-world feedback, evidence-based nutrition research,
> and the alternative meal rotation explored in this session.
>
> **Status: ✅ Implemented — 2026-04-19**
> All changes below are live in the app. Backups of v1 data are in `reference/backup-v1/`.

---

## Dinner Rotation Check — Is 7 Enough?

**Yes. 7 unique dinners is exactly right for a 14-day cycle.** Each dinner appears exactly
2× — which also matches your real-world behaviour (D4 was already made twice in one week).

### The 7 confirmed dinners

| Code | Meal | Protein source | Gio kcal / P | Zefyra kcal / P |
|---|---|---|---|---|
| D1 | Baked Salmon + Broccoli & Sweet Potato | Salmon | 710 / 52 g | 455 / 35 g |
| D2 | Tempeh Soba Stir-fry | Tempeh + egg | 680 / 52 g | 505 / 38 g |
| D3 | Beef Lentil Bolognese | Beef mince | 730 / 62 g | 500 / 42 g |
| D4 | Tuna Kimchi Brown Rice Bowl | Tuna | 690 / 62 g | 405 / 34 g |
| D6 | Chicken Orzo + Mushrooms | Chicken breast | 715 / 60 g | 475 / 40 g |
| D8 | Steak Night | Beef steak | 730 / 65 g | 470 / 42 g |
| D9 | Miso Glazed Cod + Edamame Soba | Cod | 650 / 60 g | 420 / 40 g |
| | **Averages** | | **701 / 59 g** | **461 / 39 g** |
| | **Targets** | | **~700 / 55–65 g** | **~450 / 32–40 g** |

Dinner averages are almost exactly on target for both. ✅

### Full daily average check

| | Gio actual | Gio target | Zefyra actual | Zefyra target |
|---|---|---|---|---|
| Breakfast | ~800 kcal / 41 g P | 800–900 / 35–42 g | ~449 kcal / 24 g P | 420–450 / 20–25 g |
| Lunch | ~780 kcal / 77 g P | 800–850 / 65–80 g | ~491 kcal / 40 g P | 450–480 / 35–45 g |
| Snack | ~186 kcal / 16 g P | 200–270 / 20–25 g | ~138 kcal / 12 g P | 180–210 / 14–20 g |
| Dinner | ~701 kcal / 59 g P | 650–750 / 55–65 g | ~461 kcal / 39 g P | 440–470 / 30–38 g |
| **Total** | **~2 466 kcal / 193 g P** | **2 950 / 225 g** | **~1 539 kcal / 115 g P** | **1 750 / 118 g** |

### What the numbers reveal

**Zefyra:** The 211 kcal gap and 3 g protein gap are small and mostly explained by the snack
being eaten inconsistently. If the snack is eaten every day (S2 or S3), the gap largely
closes. No structural problem here. ✅

**Gio:** The 484 kcal gap and 32 g protein shortfall are more significant and worth
understanding. Breakfast, lunch, and dinner averages all land within their target ranges —
the gap lives almost entirely in the **snack column** (modelled at ~186 kcal / 16 g P vs.
a target of 200–270 kcal / 20–25 g). The root cause is that S1 was removed and S4 is
only on workout days, leaving rest days with a light snack. Two fixes:

1. **Consistent snack every day** — S3 (walnuts + cottage cheese, 260 kcal / 20 g P) on
   rest days closes most of the gap.
2. **Protein bar (pending)** — if it passes the label check, it becomes the rest-day snack
   for Gio and adds the missing ~250–300 kcal + protein.

Neither requires changing the dinner rotation. The 7-dinner lineup is well-calibrated. ✅

### Minor flags (not blocking)

| Flag | Meal | Issue | Fix |
|---|---|---|---|
| D1 & D2 are 3 g below Gio's lower dinner target | 52 g P vs. 55 g target | Non-critical — averages out | Add 1 extra egg to D2 scramble, or slightly larger salmon portion in D1 |
| D4 is low calorie for Zefyra | 405 kcal vs. ~450 target | 45 kcal short | Have S3 or a slightly larger snack on D4 days |
| D9 is slightly low calorie for Zefyra | 420 kcal vs. ~450 target | 30 kcal short | Same fix — snack compensates |

### Micronutrient coverage across the 7 dinners

| Nutrient | Coverage | Rating |
|---|---|---|
| Omega-3 EPA/DHA | D1 salmon only (2/14 nights of oily fish) | ⚠️ Light — see note below |
| Zinc | D3 beef + D8 steak = 4 red meat nights | ✅ Good |
| Iron (haem) | D3, D8, D4 | ✅ Adequate |
| Vitamin D | D1 salmon + D9 cod = 4 nights | ✅ Reasonable |
| Magnesium | D2 tempeh + edamame, D1 broccoli | 🟡 Moderate |
| Probiotics | D4 kimchi × 2 | ✅ Good |
| Fibre variety | D3 lentils, D2 soba, D4 rice, D6 mushrooms | ✅ Good |
| Protein diversity | 5 different sources across 7 meals | ✅ Strong |

**Omega-3 note:** Only D1 (salmon) provides significant EPA/DHA — 2 nights out of 14.
Tuna (D4) and cod (D9) are both low-omega-3 fish. This is the one genuine gap in the
dinner rotation. It won't cause a problem week-to-week, but if you want to address it
later without adding an 8th dinner, the simplest upgrade is swapping D4 to sardines or
mackerel once per cycle on rotation — same bowl format, different fish.

### Verdict

The 7-dinner rotation is well-designed and does not need a second new dinner added.
D7 (shakshuka) is removed, D9 (miso cod) fills that slot. No 8th dinner is necessary.
The D10 shortlist in this document can be used for a future v3 cycle when you want
variety — there's no nutritional gap that requires adding one now.

---

## What Changes and Why — One-Page Summary

| # | Change | Reason |
|---|---|---|
| 1 | B2 gets cottage cheese as a default ingredient | You already do this — formalise it |
| 2 | Add B2b (sunny-side up + pesto + feta) as a 4th breakfast | Your own variation, works well |
| 3 | Replace L3 with Tuna Cracker Plate | L3 was never eaten; this is what you actually made |
| 4 | Replace D2 + D5 with Tempeh Soba Stir-fry | Neither was made; hybrid is what happened in practice |
| 5 | Add Steak Night as an official dinner | You eat steak weekly — it belongs in the plan |
| 6 | Add one new diverse dinner (your choice from shortlist) | Research showed the rotation is too narrow |
| 7 | Schedule D4 (Tuna Kimchi Bowl) twice per 14-day cycle | Made it twice in one week — it's a clear favourite |
| 8 | Move D3 (Bolognese) to twice per 14-day cycle | Biggest hit of the dinners |
| 9 | Remove S1 (Apple + Almond Butter) | Not eaten |
| 10 | Fix snack-to-workout-day matching | S4 (whey) was on rest days — wasteful |
| 11 | Add pesto to grocery catalog | Needed for B2b |
| 12 | Add steak to grocery catalog | Needed for Steak Night dinner |
| → | Protein bar analysis | Pending label data from Zefyra |

---

## 1. Breakfast Changes

### B1 — Overnight Oats Power Bowl · KEEP, no changes
Works well. Only barrier is night-before prep. No recipe changes needed.

**Schedule note:** Position B1 on days when the previous evening had a simple dinner
(e.g. after D4 Tuna Kimchi Bowl — fast dinner = more energy to prep oats). B2 remains
the automatic fallback when prep didn't happen.

---

### B2 — Scrambled Eggs & Avocado Toast · KEEP + UPDATE RECIPE

**Change:** Add cottage cheese as a **default ingredient**, not optional.

Updated quantities:
- Gio: 4 eggs · 100 g cottage cheese scrambled in · 2 slices whole grain bread · ½ avocado · 60 g spinach
- Zefyra: 3 eggs · 80 g cottage cheese scrambled in · 1 slice whole grain bread · ¼ avocado · 40 g spinach

Updated macros (estimated):
- Gio: ~760 kcal · 47 g P · 36 g C · 38 g F
- Zefyra: ~465 kcal · 30 g P · 23 g C · 27 g F

> ✅ Review: does this feel like the right quantities for the cottage cheese?

---

### B2b — Sunny-Side Up Eggs + Pesto Toast + Feta & Tomato · NEW BREAKFAST

A formal variant of B2. Add as B4 in the catalog (or keep as B2b — your call on naming).

Ingredients:
- Gio: 3 eggs (sunny-side up) · 2 slices whole grain bread · 1.5 tbsp pesto · 30 g feta · 100 g cherry tomatoes · 100 g cottage cheese (on the side)
- Zefyra: 2 eggs · 1 slice whole grain bread · 1 tbsp pesto · 20 g feta · 60 g cherry tomatoes · 80 g cottage cheese (on the side)

Estimated macros:
- Gio: ~740 kcal · 44 g P · 38 g C · 36 g F
- Zefyra: ~455 kcal · 28 g P · 24 g C · 24 g F

**New grocery needed:** `pt-pesto` (pesto, tbsp)

> ✅ Review: is ½ avocado OR cottage cheese on the side, or do you sometimes have both?

---

### B3 — Greek Yogurt Power Bowl · KEEP, lower frequency

Keep in the rotation but reduce to roughly 1× per week for variety.
No recipe changes needed.

---

## 2. Lunch Changes

### L1 — Tuna Power Bowl · KEEP + ADD PREP NOTE

The meal itself is good — it just felt like too much work mid-day. No recipe change.

**Add to recipe:** "Prep tip: portion and refrigerate the rice, slice the veg, and
open the tuna the evening before. Morning assembly is then 3 minutes."

> ✅ Review: does this solve the friction or do you want a simpler version of L1?

---

### L2 — Chicken Feta Salad + Rye · KEEP + REINFORCE BATCH NOTE

The meal is liked. The problem was the chicken not being prepped on time.

**Add to prepAhead:** "Batch-cook chicken Sunday — L2 only works if this is done.
If chicken isn't prepped, fall back to L-new (Tuna Cracker Plate)."

---

### L3 — Cottage Cheese Veggie Dip Bowl · ✅ REPLACED

Replace entirely with the Tuna Cracker Plate — what you actually ate, with protein added.

**L3 new: Tuna Cracker Plate**

Ingredients:
- Gio: 2 tins tuna (240 g drained) · 4 rye crackers · 150 g cottage cheese · 80 g hummus · ½ cucumber · 100 g cherry tomatoes
- Zefyra: 1 tin tuna (120 g drained) · 3 rye crackers · 100 g cottage cheese · 40 g hummus · ½ cucumber · 60 g cherry tomatoes

Estimated macros:
- Gio: ~780 kcal · 78 g P · 46 g C · 22 g F
- Zefyra: ~475 kcal · 39 g P · 34 g C · 14 g F

No cook. 3 min assembly. Zero batch-prep dependency. ✅

> ✅ Review: does this feel right as a lunch? Any ingredients you'd swap?

---

### L5 — Boiled Egg & Edamame Salad · ✅ ADDED (post-v2 tuna fix)

Added after identifying that L1, L3, and L4 together put Gio at ~11 tins of tuna per week — nearly 3× the NHS limit of 4 tins/week. L5 replaces all tuna lunches except the day after D4, where L1 is kept intentionally to use leftover tuna.

**Ingredients:**
- Gio: 3 hard-boiled eggs (Sunday batch) · 150 g cottage cheese · 80 g edamame · 30 g feta · 4 rye crackers · 60 g mixed salad leaves · 80 g cherry tomatoes
- Zefyra: 2 hard-boiled eggs · 100 g cottage cheese · 50 g edamame · 20 g feta · 3 rye crackers · 60 g salad leaves · 60 g cherry tomatoes

Macros:
- Gio: ~720 kcal · 60 g P · 45 g C · 35 g F
- Zefyra: ~490 kcal · 41 g P · 33 g C · 23 g F

Zero cook if eggs are hard-boiled on Sunday. Uses only existing grocery catalog items.

**Tuna after fix:**
- Gio: 4 tins/week (D4 dinner + L1 next-day lunch) — at NHS limit ✅
- Zefyra: 2 tins/week — well within limit ✅

---

### Mediterranean Chickpea Salad · ADD AS L4 (with modification)

Your off-plan salad is a great recipe — it just needs protein added to function as a lunch.

**L4: Mediterranean Chickpea Salad + Tuna**

Ingredients:
- Gio: 2 tins tuna · 164 g tinned chickpeas (drained) · 1 cup cherry tomatoes · 1 cup cucumber · ¼ red onion · 30 g kalamata olives · 30 g feta · 1 tsp olive oil (reduced from 1 tbsp) · lemon juice · parsley
- Zefyra: 1 tin tuna · 130 g chickpeas · ¾ cup cherry tomatoes · ¾ cup cucumber · ¼ red onion · 20 g olives · 20 g feta · 1 tsp olive oil · lemon · parsley

Estimated macros:
- Gio: ~820 kcal · 90 g P · 52 g C · 22 g F  *(slightly high — reduce chickpeas to 120 g to bring to ~760 kcal)*
- Zefyra: ~510 kcal · 42 g P · 34 g C · 16 g F  *(slightly over — or treat as a bigger lunch day)*

**New grocery needed:** `v-kalamata` (kalamata olives, g)

> ✅ Review: happy to keep the olive oil at 1 tsp? And does adding tuna to this salad feel right or would you rather keep it vegetarian and pair it differently?

---

## 3. Dinner Changes

### D1 — Baked Salmon + Broccoli & Sweet Potato · KEEP
Top performer. No changes.

---

### D2 — Chicken & Mushroom Soba Stir-fry · REPLACE

Replace with the hybrid you actually made.

**D2 new: Tempeh Soba Stir-fry**

Ingredients:
- Gio: 200 g tempeh (sliced) · 80 g dry soba · 150 g mushrooms · 100 g bok choy · 100 g broccoli · 2 eggs (cracked in at end) · 2 tbsp soy sauce · ½ tbsp sesame oil · 2 garlic cloves · spring onions
- Zefyra: 150 g tempeh · 60 g dry soba · 100 g mushrooms · 80 g bok choy · 80 g broccoli · 2 eggs · 1.5 tbsp soy sauce · ½ tbsp sesame oil · 1 garlic clove

Estimated macros:
- Gio: ~680 kcal · 52 g P · 54 g C · 24 g F
- Zefyra: ~505 kcal · 38 g P · 42 g C · 18 g F

One pan. 20 min. ✅

> ✅ Review: do you want spinach as an option alongside / instead of bok choy? You mentioned using spinach or bok choy interchangeably — both work.

---

### D3 — Lean Beef & Lentil Bolognese · KEEP, schedule 2× per cycle

Big hit. No recipe changes. Schedule it on days 3 and 10 (both workout days for both).

---

### D4 — Tuna Kimchi Brown Rice Bowl · KEEP, schedule 2× per cycle

Your standout favourite. No recipe changes. Schedule it on days 4 and 11.

**Tuna frequency note:** With D4 twice per cycle that's up to 4 tins of tuna per week
for Gio. This is the NHS advisory ceiling for mercury. If it ever becomes 3× in a week,
swap one serving to sardines or salmon — same bowl, different fish.

---

### D5 — Tempeh Coconut Curry + Rice Noodles · REPLACE

Replaced by the new D2 Tempeh Soba Stir-fry above. Remove from catalog.

---

### D6 — Chicken Orzo + Mushrooms & Cream Cheese · KEEP

Liked when made, worked well previously. Keep in rotation.

---

### D7 — Chickpea & Spinach Shakshuka · ~~REMOVED~~ ✅ CONFIRMED

Removed from v2. The two freed slots (D7 was the only dinner appearing twice in the
original 14-day cycle) will be filled by vD2 (confirmed) and one meal from the new
shortlist below.

---

### D8 NEW — Steak Night · ADD

Formally bring the weekly steak into the plan. One occurrence per 14-day cycle.

**D8: Steak + Sweet Potato Wedges + Greens**

Ingredients:
- Gio: 250 g New York strip (or sirloin/fillet) · 200 g sweet potato (wedges) · 200 g broccoli or spinach · ½ tbsp olive oil · garlic · rosemary or thyme
- Zefyra: 160 g steak · 150 g sweet potato · 150 g greens · ½ tbsp olive oil · garlic

Estimated macros (strip steak):
- Gio: ~730 kcal · 65 g P · 44 g C · 28 g F
- Zefyra: ~470 kcal · 42 g P · 32 g C · 19 g F

**New grocery needed:** `p-steak` (beef steak / strip / sirloin, g)

> ✅ Review: do you usually do steak with sweet potato + greens or a different side?
> Also — is this always strip, or should the catalog note "any steak" generically?

---

### D9 NEW — Miso Glazed Cod + Edamame Soba · ✅ CONFIRMED

From the alternative rotation (vD2). Cod to be added to groceries next shop.

**Ingredients:**
- Gio: 250 g cod fillet · 80 g dry soba · 80 g edamame · 2 tbsp white miso · 1 tbsp mirin · 1 tbsp soy sauce · 150 g bok choy · ½ tsp sesame oil · ginger · spring onions
- Zefyra: 170 g cod fillet · 60 g dry soba · 50 g edamame · 1.5 tbsp miso · 1 tbsp mirin · 100 g bok choy · sesame oil

Estimated macros:
- Gio: ~650 kcal · 60 g P · 58 g C · 14 g F
- Zefyra: ~420 kcal · 40 g P · 42 g C · 9 g F

Oven-baked, 20 min. Very low fat — good balance on days where breakfast or lunch ran higher fat.

**New groceries needed:** `p-cod` · `pt-miso` · `pt-mirin`

---

### D10 NEW — Second diverse dinner · → PENDING: CHOOSE ONE

D7 is removed, so **two** new dinners are needed. vD2 fills one slot.
Pick one more from the shortlist below — all 5 are from cuisines not in the plan at all.

---

| # | Cuisine | Protein | Gio kcal / P | Zefyra kcal / P | Time |
|---|---|---|---|---|---|
| A | Greek | Chicken thigh | 700 kcal / 58 g | 450 kcal / 36 g | 25 min |
| B | Brazilian | Turkey mince | 680 kcal / 62 g | 440 kcal / 38 g | 25 min |
| C | Indonesian | Pork tenderloin | 705 kcal / 60 g | 455 kcal / 37 g | 20 min |
| D | Lebanese | Beef mince | 695 kcal / 58 g | 445 kcal / 35 g | 20 min |
| E | Portuguese | Mackerel | 690 kcal / 56 g | 445 kcal / 34 g | 18 min |
| F | Ethiopian | Eggs + lentils | 680 kcal / 55 g | 440 kcal / 34 g | 25 min |
| G | Taiwanese | Tofu | 675 kcal / 54 g | 435 kcal / 33 g | 22 min |
| H | French | Duck breast | 720 kcal / 60 g | 460 kcal / 37 g | 25 min |

---

#### Option A — Greek Lemon Chicken Thighs + Orzo & Spinach
**Cuisine:** Greek · **Protein:** Chicken thigh · **Time:** 25 min · **1 pan**

Chicken thighs seared until golden, then orzo cooked directly in the same pan with lemon,
garlic, chicken stock, and spinach wilted in at the end. Finished with feta crumble.
Distinct from D6 (chicken orzo) — thigh vs. breast, lemon-herb vs. creamy mushroom sauce.

**New groceries:** None — uses existing `p-chicken` (or add `p-chicken-thigh` for thigh specifically), orzo, feta, spinach, lemon all already in catalog.

---

#### Option B — Brazilian Turkey & Black Bean Stuffed Peppers
**Cuisine:** Brazilian · **Protein:** Turkey mince · **Time:** 25 min (5 min prep + 20 min oven passive)**

Halved bell peppers filled with seasoned turkey mince, black beans, pre-cooked rice, smoked
paprika, cumin, and a small dollop of cream cheese on top. Roasted 20 min — mostly oven time,
minimal active cooking. Turkey mince is leaner than beef and a completely new protein in the plan.

**New groceries:** `p-turkey` (turkey mince, g) · `pt-black-beans` (tinned black beans, g)

---

#### Option C — Indonesian Pork Tenderloin Satay Bowl
**Cuisine:** Indonesian · **Protein:** Pork tenderloin · **Time:** 20 min · **2 pans**

Pork tenderloin sliced thin and pan-fried 8 min, then tossed in a quick satay sauce (peanut
butter + soy + lime + ginger + chilli). Served over jasmine or brown rice with cucumber slices
and spring onion. Pork tenderloin is one of the leanest cuts available. Different from the
Vietnamese pork in the alternative rotation — Indonesian spice profile, different sauce.

**New groceries:** `p-pork` (pork tenderloin, g) · jasmine rice optional (reuse `c-rice`)

---

#### Option D — Lebanese Spiced Beef & Cauliflower Rice (Hashweh-style)
**Cuisine:** Lebanese · **Protein:** Lean beef mince · **Time:** 20 min · **1 pan**

Lean beef mince browned with cinnamon, allspice, pine nuts, and tomato paste, then served
over cauliflower rice (or brown rice) with a yogurt drizzle and fresh parsley. The warm spice
profile (cinnamon + allspice) is completely different from the Italian bolognese, and cauliflower
rice makes this the lowest-carb dinner option in the entire plan — good on rest days.

**New groceries:** `v-cauliflower` (cauliflower, g) · `pt-allspice` (ground allspice, tsp) · `pt-pine-nuts` (pine nuts, g)

---

#### Option E — Portuguese Mackerel + White Beans & Cherry Tomatoes
**Cuisine:** Portuguese (Caldeirada-inspired) · **Protein:** Fresh mackerel fillets · **Time:** 18 min · **1 pan**

Mackerel fillets nestled into a pan of cherry tomatoes, cannellini beans, garlic, smoked
paprika, and olive oil. Lid on, cook 12 min — almost entirely passive. Mackerel has 4×
the omega-3 of tuna per serving, is very cheap, and is the most nutritionally distinct fish
option in this shortlist. The bean base means no extra grain needed.

**New groceries:** `p-mackerel` (fresh mackerel fillets, g) · `pt-white-beans` (tinned cannellini beans, g)

---

#### Option F — Ethiopian-Spiced Lentil & Egg Bake (Fit Fit–inspired)
**Cuisine:** Ethiopian · **Protein:** Eggs + red lentils · **Time:** 25 min · **1 pan**

Red lentils simmered in a berbere-spiced tomato sauce with onion, garlic, and spinach.
Eggs cracked directly in and cooked to soft-set. Completely different from shakshuka
(which is why D7 was removed) — the berbere spice blend (chilli + fenugreek + cardamom +
coriander) gives it a completely different flavour. Good plant-based dinner that still
hits protein via the egg + lentil combination.

**New groceries:** `pt-berbere` (berbere spice blend, tsp) — or sub with smoked paprika + cayenne + cumin + cardamom from existing pantry

---

#### Option G — Taiwanese Cold Sesame Tofu Noodle Bowl
**Cuisine:** Taiwanese · **Protein:** Extra-firm tofu · **Time:** 22 min · **2 pans**

Extra-firm tofu pressed and pan-fried until golden. Soba noodles tossed cold in a sesame
paste + soy + rice vinegar + chilli oil sauce. Topped with tofu, edamame, cucumber, and
sesame seeds. Very different from the tempeh soba stir-fry — cold format, sesame-sour
dressing, and tofu vs. tempeh give an entirely different eating experience.

**New groceries:** `pt-chilli-oil` (chilli oil, tsp) · `pt-rice-vinegar` (rice vinegar, tbsp) · `p-tofu` (extra-firm tofu, g)

---

#### Option H — French Duck Breast + Puy Lentils & Wilted Greens
**Cuisine:** French bistro · **Protein:** Duck breast · **Time:** 25 min · **1 pan**

Duck breast scored and rendered skin-side down for 8 min until crisp, flipped 4 min, rested.
Puy lentils warmed in the same pan drippings with garlic, thyme, shallot, and a splash of
red wine vinegar. Baby kale or chard wilted in at the end. The most restaurant-quality dinner
in this shortlist for the least effort. Duck is high in protein and iron, with a deep
satisfying flavour no other meal in the plan comes close to.

**New groceries:** `p-duck` (duck breast, g) · `c-puy-lentils` (Puy/green lentils, g) · `pt-red-wine-vinegar` (red wine vinegar, tsp)

---

> → **PENDING: Choose 1 option (A–H) to be D10 in v2.**

---

## 4. Snack Changes

### S1 — Apple + Almond Butter · REMOVE
Not eaten. Remove from catalog and schedule.

### S2 — Rye Crackers + Hummus · KEEP
Zefyra's regular go-to. Keep as rest-day snack.

### S3 — Walnuts + Cottage Cheese · KEEP, try deliberately for Gio
Not reached yet but easy and nutritionally good for Gio on training days.
Schedule it deliberately once in v2 to test.

### S4 — Whey Protein Shake · KEEP, workout days only
Move to workout days exclusively. Remove from rest-day slots.

### Protein Bars · → PENDING
> Zefyra to provide bar name + nutrition label.
> Once provided: analyse protein source, sugar, and calorie fit against snack targets
> (Gio ~250 kcal max · Zefyra ~200 kcal max) and assign an S5 slot if it passes.

---

## 5. Implemented v2 14-Day Schedule ✅

```
Day  Wday  B    L    D    S    Notes
 1   Mon   B1   L5   D1   S3   Salmon; egg & edamame salad lunch
 2   Tue   B2   L2   D2   S2   Tempeh soba; chicken salad lunch
 3   Wed   B3   L5   D3   S4   Bolognese; egg salad lunch
 4   Thu   B1   L2   D4   S4   Tuna kimchi dinner (keep leftover tuna for tomorrow)
 5   Fri   B2   L1   D6   S2   Tuna power bowl lunch — leftover tuna from last night
 6   Sat   B4   L5   D8   S4   Steak night; pesto egg breakfast
 7   Sun   B1   L2   D9   S4   Miso cod; batch cook day
 8   Mon   B2   L5   D1   S3   Salmon repeat; egg salad lunch
 9   Tue   B3   L2   D2   S2   Tempeh soba; chicken salad lunch
10   Wed   B1   L5   D4   S4   Tuna kimchi dinner (keep leftover tuna for tomorrow)
11   Thu   B2   L1   D3   S4   Tuna power bowl lunch — leftover tuna from last night
12   Fri   B4   L2   D9   S5   Miso cod; protein bar snack
13   Sat   B3   L5   D8   S4   Steak night; egg salad lunch
14   Sun   B1   L2   D6   S3   Orzo; batch cook day
```

L3 and L4 remain in the meal catalog but are not scheduled — available for manual use if desired.

---

## 6. v2 Grocery Catalog Changes

### Add

| ID | Name | Category | Unit | Used in |
|---|---|---|---|---|
| `pt-pesto` | Pesto | Pantry | tbsp | B2b |
| `p-steak` | Beef steak (strip / sirloin / fillet) | Proteins | g | D8 |
| `v-kalamata` | Kalamata olives | Produce | g | L4 |

Plus whichever dinner you pick from the D9 shortlist (see Section 3 for their grocery IDs).

### Remove

| ID | Reason |
|---|---|
| *(none mandatory)* | All existing groceries are still referenced by kept meals |

> Note: if D5 (Tempeh Curry) is fully removed, `c-rice-noodles`, `f-coconut-milk`,
> and `pt-curry-paste` are no longer used by any meal. They can be removed from the
> shopping list, though they're cheap pantry items worth keeping in stock anyway.

### Quantities that will change

- `p-tuna` — increases (D4 now 2× per cycle instead of 1–2×)
- `p-cottage` — increases (B2 cottage cheese now default, L3 new version uses it)
- `p-chicken` — decreases slightly (D2 removed, D5 removed)
- `c-rice-noodles` — decreases to 0 if D5 removed
- `f-coconut-milk` — decreases to 0 if D5 removed

---

## 7. What Is NOT Changing

- Breakfast B1 recipe (no changes)
- B3 recipe (no changes)
- D1, D3, D4, D6 recipes (no changes)
- L2 recipe (no changes — only the prep reminder is added)
- All macro targets and profiles
- The 14:10 fasting protocol
- All existing supplement schedules

---

## 8. Implementation Status ✅

All items resolved and live in the app.

| # | Item | Status |
|---|---|---|
| 1 | Protein bar (S5) | ✅ Added — Healthyfit Caramel Cappuccino, 215 kcal / 23g P / 15g C / 6g F |
| 2 | D9 diverse dinner | ✅ Miso Glazed Cod + Edamame Soba |
| 3 | Steak side dishes | ✅ Sweet potato wedges + broccoli, with butter baste |
| 4 | B2 cottage cheese | ✅ 100g Gio / 80g Zefyra |
| 5 | D7 Shakshuka | ✅ Removed |
| 6 | D5 Tempeh Coconut Curry | ✅ Removed |
| 7 | L4 chickpea salad | ✅ Added with tuna; not scheduled due to tuna limits — available for manual use |
| 8 | Tuna mercury concern | ✅ Fixed with L5 (Boiled Egg & Edamame Salad) — Gio now at 4 tins/week |

---

*Draft prepared: 2026-04-18. Implemented: 2026-04-19.*
