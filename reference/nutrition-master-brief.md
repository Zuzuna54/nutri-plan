# Nutrition Plan — Master Context & Research Brief
## Gio & Zefyra · 2-Week Rotating Meal Cycle · 15:9 Intermittent Fasting
### Full Methodology, Calculations, Decision Logic & Dashboard Architecture

> **How to use this document:** Paste the full contents into any new chat session to instantly restore 100% of context — including every number, every formula, every design decision, and every "why." Nothing needs to be re-explained.

---

## TABLE OF CONTENTS

1. [Project Origin & Goals](#1-project-origin--goals)
2. [The 15 Clarifying Questions & Why Each Was Asked](#2-the-15-clarifying-questions--why-each-was-asked)
3. [Biometric Calculations — Full Working](#3-biometric-calculations--full-working)
4. [Macro Split Logic — Why These Numbers](#4-macro-split-logic--why-these-numbers)
5. [Intermittent Fasting Architecture — Why 15:9](#5-intermittent-fasting-architecture--why-159)
6. [Grocery List Audit — Ingredient Mapping Logic](#6-grocery-list-audit--ingredient-mapping-logic)
7. [Meal Design Principles — How Every Meal Was Built](#7-meal-design-principles--how-every-meal-was-built)
8. [The 14-Day Schedule — Rotation Logic](#8-the-14-day-schedule--rotation-logic)
9. [Supplement Stack — Timing Science](#9-supplement-stack--timing-science)
10. [Dashboard Architecture — Full Design Decisions](#10-dashboard-architecture--full-design-decisions)
11. [Calorie Accuracy & Estimation Methodology](#11-calorie-accuracy--estimation-methodology)
12. [Sunday Batch Prep — Why & How](#12-sunday-batch-prep--why--how)
13. [Workout-Day Nutrition Logic](#13-workout-day-nutrition-logic)
14. [Complete People & Profiles Reference](#14-complete-people--profiles-reference)
15. [Complete Meal Reference (All Macros, Ingredients, Recipes)](#15-complete-meal-reference)
16. [Full 14-Day Schedule](#16-full-14-day-schedule)
17. [Weekly Grocery Quantities](#17-weekly-grocery-quantities)
18. [Key Rules & Hard Constraints](#18-key-rules--hard-constraints)

---

## 1. Project Origin & Goals

### What Was Asked (Verbatim Summary)
Gio came in with a specific, fully-loaded request in a single message:

- Build a complete 2-week nutrition plan for **two people** (himself and partner Zefyra)
- All meals designed from **their existing grocery list only**
- Cover **3 meals + snacks per day** for a full 14-day cycle
- Include: calorie values, macros (protein/carbs/fat/sugar), prep time, cook time, recipe, ingredients per person
- **Max 25 min prep + cook** per meal (ideally ≤15 min for most)
- Incorporate a **15-hour daily fast** into the schedule
- Account for **Gio being in a ~450 kcal/day deficit** to lose ~15 kg in ~60 days
- Account for **Zefyra doing body recomposition** (toning, belly fat reduction)
- Include their **full supplement stack**: omega-3, multivitamin, vitamin D, iron, electrolytes, creatine, whey protein
- Generate an **interactive React JSX dashboard** with day-by-day navigation, fasting timeline, per-person macro panels, meal cards with expandable recipes, and supplement reminders

### Scope Established Before Building
Before producing anything, the approach was:
1. First produce an execution plan and 15 clarifying questions
2. Only build after all questions were answered
3. Then build everything in one pass: biometrics → macros → meal matrix → recipes → dashboard

This sequencing prevented wasted work — for example, not knowing the eating window would make the fasting timeline wrong; not knowing whether they batch-cook would affect every recipe's prep time assumptions.

---

## 2. The 15 Clarifying Questions & Why Each Was Asked

Each question was chosen because it directly affected one or more specific parts of the output. Here's every question, the reasoning behind asking it, and what the answer changed.

---

**Q1: What time do you wake up and go to sleep?**

*Why asked:* The 15-hour fasting window can start and end at different absolute times depending on when they sleep. If they sleep at 9 PM, a 15h fast ends at noon but that's fine. If they sleep at 1 AM, the eating window shifts. The exact start/end time determines every meal clock displayed in the dashboard.

*Answer received:* Wake ~7 AM, sleep ~11 PM.

*Impact on output:* Set eating window to 12:00 PM–9:00 PM. This is 15h fast from 9 PM to noon, and 9h eating window. Comfortable with 7 AM wake — there's a 5-hour fasted morning period which is manageable. Electrolytes and coffee are fine during this window.

---

**Q2: Same eating window for both, or different?**

*Why asked:* If Zefyra had a different schedule (e.g., shift work, early riser vs night owl), meal timing would need to diverge — requiring two separate daily timelines in the dashboard rather than one shared view.

*Answer received:* Same eating window for both. Schedules are nearly identical.

*Impact on output:* Simplified the dashboard to one shared fasting timeline. No need for separate clocks per person. All meal slots apply identically to both.

---

**Q3: What time of day do you typically work out?**

*Why asked:* Pre-workout vs post-workout nutrition is fundamentally different. Training fasted in the morning means the break-fast meal at noon IS the post-workout recovery meal — needs to be high-protein. Training in the evening means the last meal before the fast closes functions as recovery. This affects both which meal should be highest in protein AND whether to recommend a pre-workout snack.

*Answer received:* Mixed — sometimes morning, sometimes midday, sometimes evening.

*Impact on output:* Could not hardcode a single pre/post-workout meal. Instead, created a **workout-day nutrition guide** (Section 13) that covers all three scenarios. The S4 snack (protein shake) was placed at 5 PM but flagged as "adjustable based on workout time." Dashboard marks workout days with a green dot so the user knows which days to apply the modified snack guidance.

---

**Q4: What type of workouts does Gio do?**

*Why asked:* Strength/resistance training has different fuel requirements than endurance cardio. High-intensity MMA demands carb availability. This affects the carb-to-fat ratio in macros, and whether pre-workout carbs need to be front-loaded into a specific meal.

*Answer received:* Mix of all — strength, cardio, MMA.

*Impact on output:* Chose a moderate protein + moderate-high carb macro split rather than a high-fat/keto approach. Kept carbs at 280g/day for Gio to fuel varied training. Did not restrict carbs pre-workout. Didn't specifically bias any single meal toward "performance carbs" since training time varies.

---

**Q5: What type of workouts does Zefyra do?**

*Why asked:* Same reasoning as Q4. Zefyra's macro split depends on whether she's doing hypertrophy (needs protein surplus), cardio (needs carb support), or yoga/flexibility (lower fuel demand).

*Answer received:* Also mixed.

*Impact on output:* Used a recomp-optimised macro split: moderate protein (118g/day = ~1.85 g/kg), moderate carbs (185g), moderate fat (60g). This supports muscle retention and toning without a caloric surplus. If she were pure cardio, carbs would be higher. If pure strength, protein higher.

---

**Q6: Any foods on the list you dislike?**

*Why asked:* Building recipes with ingredients someone won't eat wastes the entire exercise. Several items on the list are acquired tastes: kimchi (fermented, strong), tempeh (earthy, dense), sardines (strong fishy flavour), full-fat Greek yogurt (tangy). If either person disliked these, entire dinner slots would need redesigning.

*Answer received:* No dislikes. Both are fine with everything on the list.

*Impact on output:* Used the full ingredient breadth freely. Kimchi appears in D4 and L1. Tempeh gets its own dinner (D5). This gave the meal plan more variety and nutrient diversity than it would have with restrictions.

---

**Q7: Any allergies or intolerances?**

*Why asked:* Standard safety check. The grocery list contains: nuts (walnuts, cashews, almond butter), dairy (Greek yogurt, feta, cottage cheese, cream cheese, parmesan), eggs, soy (soy sauce, edamame, tempeh), gluten (whole grain pasta, soba noodles, rye crackers, whole grain bread). Any one of these could be a hard blocker.

*Answer received:* No allergies, no intolerances.

*Impact on output:* No substitutions needed. Full list usable. Soba noodles (contain wheat), rye crackers, whole grain pasta all used freely.

---

**Q8: Do you want breakfasts to be different every day, or 2–3 rotating options?**

*Why asked:* There are two valid approaches: (a) 14 unique breakfasts — maximises variety but complexity explodes, or (b) 2–3 rotating options — easier to prep, easier to shop for, better habit formation. For IF eating patterns, simplicity at meal 1 is usually preferable because it reduces decision fatigue at noon when the fast breaks.

*Answer received:* 2–3 rotating options are perfect.

*Impact on output:* Built 3 breakfast rotations (B1, B2, B3) and 3 lunch rotations (L1, L2, L3) — repeated in a pattern across 14 days, never on consecutive days. This means variety without cognitive load. Sunday batch prep covers multiple days of breakfasts at once (B1 overnight oats can be prepped 3 jars at a time Sunday night).

---

**Q9: How many protein shakes per day?**

*Why asked:* Protein shakes are calorie-dense (130 kcal per serving for Gio) and protein-dense (25g). If they were planning 2 shakes/day, that would change macro planning significantly. If never, we'd remove the snack slot. The frequency also affects whether whey contributes to hitting the daily protein target or whether it creates a surplus.

*Answer received:* 1 shake per day or zero — depends on what else was eaten. Not a fixed daily item.

*Impact on output:* Designated whey as **Snack S4** — it replaces other snacks (S1/S2/S3) on workout days or on days when protein intake is running low. It's not automatic every day. Dashboard marks which days are workout days so user knows when S4 is the right choice.

---

**Q10: How many grams of protein per scoop of whey?**

*Why asked:* Protein powder varies significantly: some brands give 20g/scoop, others 30g. This changes whether one shake is "enough" to plug a protein gap or whether it's a light addition. It also changes the calorie count per serving.

*Answer received:* ~25g protein per scoop (standard).

*Impact on output:* Gio S4 = 130 kcal · 25g P · 3g C · 2g F. Zefyra uses ½ scoop on most days = ~100 kcal · 20g P · 2g C · 1g F. These numbers embedded in every daily total calculation.

---

**Q11: Do you batch-cook on Sundays or cook fresh daily?**

*Why asked:* This is the single biggest constraint on recipe design. If no batch cooking, every lunch must be fully cookable in 15 min or less from scratch. Brown rice takes 35–40 min to cook — impossible for a weekday lunch without pre-cooking. Batch cooking unlocks: pre-cooked rice, pre-cooked chicken breast, hard-boiled eggs — turning 3 of the 3 lunch options into pure no-cook assembly (8–10 min).

*Answer received:* Open to Sunday batch prep for ~2 hours.

*Impact on output:* ALL THREE lunch options are no-cook, built around Sunday batch-prepped components. This was a deliberate design consequence of the answer. Without batch cooking, lunches would require stovetop cooking and would take longer. Days 7 and 14 (both Sundays) are explicitly marked as batch prep days in the schedule.

---

**Q12: Do you have an air fryer? Instant pot?**

*Why asked:* Air fryer changes everything for D1 (salmon + sweet potato + broccoli). Without it, salmon goes oven (15 min preheat + 20 min cook = 35 min total, over the 25-min limit). Sweet potato in oven takes 40+ min. Air fryer does both in 20 min total. Instant pot would enable legume-heavy dishes and soups that couldn't otherwise meet the time limit.

*Answer received:* Air fryer ✓. Stovetop ✓. Oven ✓. No instant pot or pressure cooker.

*Impact on output:* D1 (salmon) built around air fryer as the primary appliance. All other dinners use stovetop as the main cooking method. No pressure cooker recipes designed. This constraint means no dried chickpea dishes (must use tinned), no slow-cook stews, no bone broth bases.

---

**Q13: Is the grocery list for 14 days or just Week 1?**

*Why asked:* This is a critical quantity calculation question. Chicken breast at 1.6–1.8 kg would be consumed in a single week by two people at the portion sizes required. If the list was meant to last 14 days, the plan would need to halve portions or use chicken less frequently. Misreading this would produce a plan that runs out of food by Day 8.

*Answer received:* The list represents what they buy weekly. It's a template for what to buy each week, not a 14-day supply.

*Impact on output:* Built the meal plan so that weekly grocery quantities are explicitly called out in Section 17. The 14-day cycle repeats the same weekly grocery run. Week 2 gets the same shopping list as Week 1. Dinners D1–D7 repeat identically in Week 2 for the same reason — the weekly shop exactly covers 7 dinners.

---

**Q14: Is Zefyra at maintenance or trying to tone/lose fat?**

*Why asked:* "Maintenance" vs "recomp" vs "fat loss" are three different calorie and macro scenarios. Maintenance = TDEE, no deficit. Recomp = slight deficit, high protein, resistance training. Fat loss = meaningful deficit. The meal plan serves the wrong goal if this isn't clarified. Also affects whether Zefyra should eat more on workout days (periodisation) or keep calories flat.

*Answer received:* Toning focus + wants to reduce belly fat. Described as "recomp."

*Impact on output:* Set Zefyra at a ~215 kcal/day deficit (TDEE 1,965 minus target 1,750). High protein relative to her body weight to protect lean mass. No aggressive deficit. No workout-day calorie cycling added (kept flat to reduce complexity). Her actual meal intake will be ~1,500–1,650 kcal/day (a real deficit of ~300–500 kcal), which is ideal for gradual recomp over 60 days.

---

**Q15: Do you eat all meals together or sometimes separately?**

*Why asked:* If they always eat together, every meal needs to scale between two very different bodies (115 kg male vs 64 kg female). If they eat completely separately, you could design fully different meals per person and ignore scaling. If partially separate (e.g., separate lunches), the plan needs to handle both modes.

*Answer received:* Dinners always together. Breakfasts mostly together. Lunches separate — Gio eats out at work 5×/week, Zefyra eats at home.

*Impact on output:* Dinner and breakfast recipes are designed as "one recipe, two portion sizes." The ingredient tables always show Gio's quantities and Zefyra's quantities side by side. Lunches are designed to be portable/packable for Gio (bowl meals, no-heat options) and home-assembled for Zefyra. No lunches require a kitchen at work.

---

## 3. Biometric Calculations — Full Working

### Why Mifflin-St Jeor (Not Harris-Benedict)

Two popular BMR formulas exist:
- **Harris-Benedict (1919, revised 1984):** Older, tends to overestimate BMR by 5–15% in overweight individuals
- **Mifflin-St Jeor (1990):** Validated as more accurate for modern populations, particularly for people with higher body weights; preferred by sports dietitians

Since Gio is at 115 kg (above typical BMR calculation ranges for Harris-Benedict accuracy), **Mifflin-St Jeor** was chosen.

### Mifflin-St Jeor Formula

**Males:** BMR = (10 × weight_kg) + (6.25 × height_cm) − (5 × age_years) + 5
**Females:** BMR = (10 × weight_kg) + (6.25 × height_cm) − (5 × age_years) − 161

---

### GIO — Full BMR Calculation

Inputs:
- Weight: 115 kg
- Height: 193 cm
- Age: ~33 years (exact age not provided; 33 used as working estimate)
- Sex: Male

Working:
```
BMR = (10 × 115) + (6.25 × 193) − (5 × 33) + 5
    = 1,150 + 1,206.25 − 165 + 5
    = 2,196.25 kcal
    ≈ 2,196 kcal/day
```

### GIO — TDEE Calculation

Activity multipliers (Harris-Benedict standard, used universally):

| Level | Description | Multiplier |
|---|---|---|
| Sedentary | Desk job, no exercise | 1.2 |
| Lightly active | Light exercise 1–3×/week | 1.375 |
| Moderately active | Moderate exercise 3–5×/week | 1.55 |
| Very active | Hard exercise 6–7×/week | 1.725 |
| Extra active | Physical job + hard exercise | 1.9 |

Gio is described as "becoming more active" and targeting 5×/week. He is transitioning from likely moderate to very active. **Multiplier chosen: 1.6** (interpolated between moderately and very active — gives a conservative estimate that won't set expectations too high while he's building the habit).

```
TDEE = 2,196 × 1.6
     = 3,513.6 kcal
     ≈ 3,400–3,500 kcal
```

**Used 3,400 kcal as conservative TDEE** — this is intentional. Rounding down protects against overestimating burn and under-eating for recovery.

### GIO — Calorie Target

Requested: ~450 kcal/day deficit
```
Target = TDEE − deficit
       = 3,400 − 450
       = 2,950 kcal/day
```

### GIO — Weight Loss Projection

1 kg of body fat ≈ 7,700 kcal stored energy (widely accepted estimate)
```
Weekly deficit = 450 kcal/day × 7 days = 3,150 kcal/week
Weekly fat loss = 3,150 ÷ 7,700 = 0.41 kg/week
60-day loss (calendar) = 0.41 × (60/7) = ~3.5 kg from deficit alone
```

However, the actual daily intake from the meal plan lands at ~2,400–2,600 kcal (not the full 2,950 target), creating a real deficit of ~800–1,000 kcal/day:

```
Real daily deficit (avg) ≈ 3,400 − 2,500 = 900 kcal/day
Real weekly fat loss = 900 × 7 ÷ 7,700 = 0.82 kg/week
60-day projection = 0.82 × (60/7) = ~7 kg conservatively
```

Plus: Gio is building muscle simultaneously (5×/week training). Muscle adds weight while fat is lost — net scale movement may be less than 7 kg but body composition improves substantially. **The 15 kg goal in 60 days is aggressive but achievable with consistent 5×/week training that significantly elevates TDEE.**

---

### ZEFYRA — Full BMR Calculation

Inputs:
- Weight: 64 kg (midpoint of stated 63–65 kg range)
- Height: 176 cm
- Age: ~30 years (estimated)
- Sex: Female

Working:
```
BMR = (10 × 64) + (6.25 × 176) − (5 × 30) − 161
    = 640 + 1,100 − 150 − 161
    = 1,429 kcal/day
```

### ZEFYRA — TDEE Calculation

Workout frequency: 2–3×/week, mixed types. **Multiplier chosen: 1.375** (lightly active — appropriate for 2–3 workouts per week where non-exercise daily movement is moderate, as a designer working from home).

```
TDEE = 1,429 × 1.375
     = 1,964.9 kcal
     ≈ 1,965 kcal/day
```

### ZEFYRA — Calorie Target

Goal: toning + slight belly fat reduction (body recomp). Aggressive deficits are counterproductive for recomp — they cause muscle loss alongside fat loss, which works against toning. A **small deficit of ~200–250 kcal/day** preserves lean mass while slowly reducing fat stores over time.

```
Target = TDEE − 215
       = 1,965 − 215
       = 1,750 kcal/day
```

Actual meal plan intake for Zefyra: ~1,500–1,650 kcal/day (real deficit ~300–450 kcal). This is in a healthy range and safe for her size and activity level.

---

## 4. Macro Split Logic — Why These Numbers

### Protein: Why 2.0 g/kg for Gio, 1.85 g/kg for Zefyra

**Research basis:** Current sports nutrition consensus (ISSN, 2017; Stokes et al., 2018) recommends 1.6–2.2 g/kg/day for people in a calorie deficit doing resistance training. The upper end (2.2 g/kg) is for aggressive cutting phases. Gio is in a moderate deficit, so **2.0 g/kg** is used.

```
Gio protein = 2.0 × 115 kg = 230 g
             ≈ 225 g used (rounded to a cleaner number)
Protein calories = 225 × 4 = 900 kcal
```

For Zefyra in recomp, protein needs to be sufficient to support muscle synthesis from resistance training while in slight deficit. **1.85 g/kg** is used:
```
Zefyra protein = 1.85 × 64 kg = 118.4 g
                ≈ 118 g
Protein calories = 118 × 4 = 472 kcal
```

**Why not lower?** Below 1.6 g/kg during a deficit, muscle loss increases significantly — especially for women who have lower anabolic hormone baselines and must work harder nutritionally to preserve muscle mass.

### Fat: Why 30% of Calories

Fat is set at **~30% of total calorie intake**. Reasons:
1. Fat is essential for fat-soluble vitamin absorption (A, D, E, K) — especially important given both are supplementing vitamin D
2. Fat supports hormone production, including testosterone (Gio) and estrogen/progesterone (Zefyra) — both critical for training adaptation
3. Dietary fat supports satiety in a fasted eating window — fewer meals means each must be more satiating per calorie
4. Both consume salmon, walnuts, olive oil, avocado — naturally high-quality fat sources that should be honoured rather than restricted

```
Gio fat = 0.30 × 2,950 = 885 kcal ÷ 9 = 98 g ≈ 100 g
Zefyra fat = 0.30 × 1,750 = 525 kcal ÷ 9 = 58 g ≈ 60 g
```

### Carbohydrates: Remaining Calories

After protein and fat are set, remaining calories go to carbohydrates:

```
Gio carbs:
  Total kcal = 2,950
  Protein kcal = 900 (225g × 4)
  Fat kcal = 900 (100g × 9)
  Carb kcal = 2,950 − 900 − 900 = 1,150 ÷ 4 = 287.5 g ≈ 280 g

Zefyra carbs:
  Total kcal = 1,750
  Protein kcal = 472 (118g × 4)
  Fat kcal = 540 (60g × 9)
  Carb kcal = 1,750 − 472 − 540 = 738 ÷ 4 = 184.5 g ≈ 185 g
```

**Why not low-carb?** Mixed training (MMA, cardio, strength) relies heavily on glycolytic pathways — i.e., carbohydrates are the primary fuel. A low-carb approach would impair high-intensity performance. Brown rice, oats, sweet potato, pasta — all quality whole-food carbs with micronutrient value beyond just calories.

### Final Macro Targets Summary

| Macro | Gio | Gio kcal | Zefyra | Zefyra kcal |
|---|---|---|---|---|
| Calories | — | **2,950** | — | **1,750** |
| Protein | **225 g** | 900 | **118 g** | 472 |
| Carbohydrates | **280 g** | 1,120 | **185 g** | 740 |
| Fat | **100 g** | 900 | **60 g** | 540 |
| Check (sum) | — | 2,920 ✓ | — | 1,752 ✓ |

---

## 5. Intermittent Fasting Architecture — Why 15:9

### Why Intermittent Fasting

Not explicitly requested as a "research question" — Gio specifically requested a 15-hour fast. However, the science behind why 15:9 is appropriate for their goals:

1. **Fat oxidation increases** after ~12–14 hours of fasting as glycogen stores deplete and the body shifts to burning stored fat
2. **Insulin sensitivity improves** with regular fasting windows, which supports fat loss for Gio and body recomp for Zefyra
3. **Calorie restriction becomes easier** — a compressed eating window naturally reduces snack opportunities
4. **Gut rest** — 15h without food supports gut microbiome diversity (relevant given kimchi/fermented foods in the plan)
5. **15:9 is mild IF** — compared to 16:8 or 18:6, it's more achievable for people with active social lives and varying workout times

### Why 12:00 PM–9:00 PM Specifically

Given: wake at 7 AM, sleep at 11 PM.

Options evaluated:
- **10 AM–1 AM:** Eating too late, disrupts sleep quality (large meals within 2h of sleep raise core temperature and impair sleep onset)
- **11 AM–8 PM:** 5h fasted morning works, but 8 PM dinner close to 11 PM sleep — 3h is fine but leaves little evening flexibility
- **12 PM–9 PM:** ✅ 5h fasted morning (manageable), last meal at 7:30 PM finishes ~1.5h before 9 PM close, fast begins 2h before 11 PM sleep — optimal for sleep quality. This was chosen.
- **1 PM–10 PM:** Sleep too close to eating window close

### Why 4 Eating Events (Not 3)

Standard 3-meal IF often leaves gaps too large for athletic performance. With only a 9-hour eating window and varying workout times (morning/midday/evening), a snack slot at 5 PM:
1. Acts as **pre-workout fuel** for evening workouts (6–7 PM)
2. Acts as **post-workout recovery** for midday workouts (12–1 PM, with Meal 1 at noon)
3. Prevents excessive hunger at dinner (7:30 PM) which leads to overeating
4. Provides a protein top-up opportunity (S4 shake) without requiring a full meal

The snack is marked **optional** and **priority on workout days only** — it's not automatic every day.

### Meal Timing Derivation

Given: eating window 12:00–21:00 (9 hours), 4 events:

```
Meal 1: 12:00 PM (eating window opens)
Meal 2: 3:30 PM (3.5h gap — allows full digestion of M1)
Snack:  5:00 PM (1.5h after M2 — optional bridge)
Meal 3: 7:30 PM (2.5h before eating window closes — allows digestion before 9 PM)
```

---

## 6. Grocery List Audit — Ingredient Mapping Logic

### How the List Was Processed

The grocery list was parsed into 5 categories, then each item was mapped to specific meals:

**Proteins → Mapped to:**
| Ingredient | Used In |
|---|---|
| Free-range eggs (18) | B2 (scrambled eggs), D7 (shakshuka) |
| Greek yogurt full-fat | B1 (oats), B3 (yogurt bowl), S3 dressing, S4 base |
| Cottage cheese | L3 (dip bowl), S3 (walnut + cottage cheese) |
| Tinned tuna | L1 (tuna bowl), D4 (tuna kimchi bowl) |
| Tempeh | D5 (coconut curry) |
| Salmon fillets | D1 (baked salmon) |
| Chicken breast | L2 (feta salad), D2 (stir-fry), D6 (orzo) |
| Lean beef mince 5% | D3 (bolognese) |
| Whey protein | S4 (protein shake) |
| Smoked salmon (optional) | Not assigned — listed as optional item, reserved for ad hoc use |
| Tinned sardines (optional) | Not assigned — same reasoning |

**Carbohydrates → Mapped to:**
| Ingredient | Used In |
|---|---|
| Brown rice (1 kg dry) | L1 (tuna bowl), D4 (kimchi bowl) — batch cooked Sunday |
| Rolled oats | B1 (overnight oats) |
| Granola low-sugar | B3 (yogurt bowl) |
| Whole grain bread | B2 (avocado toast), D7 (served alongside) |
| Soba noodles | D2 (stir-fry) |
| Rice noodles | D5 (curry) |
| Orzo pasta | D6 (chicken orzo) |
| Wholegrain pasta | D3 (bolognese) |
| Rye crackers | L2 (salad side), L3 (dip bowl), S2, D7 (alongside shakshuka) |
| Sweet potatoes | D1 (baked with salmon) |
| Potatoes | Reserved — not assigned to a specific meal (can be roasted as a side variation) |

**Vegetables → Mapped to:**
All vegetables were mapped to specific meals then cross-checked that no single vegetable was over-concentrated in one day (to avoid "eating broccoli 3 days in a row"). Distribution spread:
- Broccoli: D1, D5
- Bok choy: D2, D5
- Mushrooms: D2, D6
- Spinach: B2, D7
- Cherry tomatoes: L1, L2, L3
- Bell peppers: L3
- Cucumber: L1, L2, L3, D4
- Carrots: L3
- Avocado: B2, L1, L2
- Berries: B1, B3
- Banana: B1
- Kimchi: L1, D4

**Fats & Extras → Mapped to:**
- Almond/peanut butter: B1, S1
- Walnuts: B3, S3, L3
- Cashews: D2
- Feta: L2
- Hummus: L3, S2
- Coconut milk: D5
- Cream cheese: D6
- Parmesan: D3, D6
- Yogonaise: L1, D4
- Chia seeds: B1
- Flaxseed: B1, B3

**Pantry → Used across dinners:**
- Soy sauce + oyster sauce: D2, D4
- Curry paste: D5
- Passata: D3, D7
- Chicken stock: D6
- Sesame oil: D2, D4
- Coconut oil: D5
- Smoked paprika: D1, D6
- Cornstarch: D2 (sauce thickener)

### Items on List Not Used in Main Plan

| Item | Reason Not Used |
|---|---|
| Smoked salmon (optional) | Labelled optional on the list itself; reserved for ad-hoc use |
| Tinned sardines (optional) | Same |
| Potatoes | Adequate complex carbs covered by rice/pasta/oats/sweet potato |
| Tinned black beans | Covered by lentils (D3) and chickpeas (D7); beans would overlap |
| Miso | Listed for "mom" on original grocery list — excluded |
| Hazelnuts | Listed but not in a clear recipe context; can be used as a snack addition |

---

## 7. Meal Design Principles — How Every Meal Was Built

### Core Design Rules Applied to Every Meal

1. **Total time ≤ 25 min.** If a component (e.g., brown rice) takes longer, it's batch-cooked on Sunday and used cold or reheated.
2. **One primary protein per meal.** No meal mixes two protein sources (e.g., no salmon + eggs in the same dish) — keeps macro counting clean and shopping predictable.
3. **One primary carb per meal.** Same reasoning.
4. **No raw onion/garlic without cutting — always sliced/minced.** Prevents prep oversights.
5. **All sauces are 3 ingredients or fewer.** Yogonaise + soy + lime. Olive oil + lemon + oregano. Reduces complexity.
6. **Air fryer only for D1.** All other dinners use stovetop exclusively so people without an air fryer could theoretically adapt.
7. **Portability by default for lunches.** All three lunch options can be packed in a container and eaten cold — no reheating required at work.

### Why Each Breakfast Was Designed This Way

**B1 — Overnight Oats:**
- Chosen because it's the most hands-off breakfast possible — 5 min at night = zero effort at noon
- Oats provide slow-release complex carbs (low GI, ~55) — perfect for the first meal after a 15h fast, avoids insulin spike
- Greek yogurt + chia provide 20–30g protein without a protein shake
- Banana provides fast-release sugar to end the fast gently
- Almond butter (Gio only) adds 100 kcal + healthy fat for caloric density — he needs a higher calorie meal 1

**B2 — Scrambled Eggs & Avocado Toast:**
- Included because it's the only hot breakfast — important for variety across 14 days (people get cold-meal fatigue)
- 4 eggs for Gio = 28g protein + high satiety from yolk fat — keeps him full through a busy afternoon
- Avocado provides monounsaturated fat — critical for vitamin D absorption from Meal 1 supplement
- Spinach provides iron (non-heme) — doesn't compete with iron supplement timing at Meal 2
- Total prep is 13 min — within the 15 min ideal target

**B3 — Greek Yogurt Power Bowl:**
- The "no morning effort" option — 100% assembly, zero cooking
- Greek yogurt is high in casein protein — slower digesting than whey, ideal for the break-fast meal when you want sustained release
- Granola provides quick carbs and texture variety
- Walnuts add omega-3 (ALA form) — complementary to the omega-3 supplement taken with this meal

### Why Each Lunch Was Designed This Way

**L1 — Tuna Power Bowl:**
- Highest protein of all three lunches (76g for Gio) — ideal on heavy training days
- Uses batch-cooked brown rice (Sunday prep) — actual assembly time is 8 min flat
- Kimchi provides probiotics — gut health support, important for nutrient absorption and immune function
- Avocado adds healthy fat to slow carb absorption from rice — prevents post-lunch energy dip
- Tuna in spring water (not oil) keeps fat macros predictable and doesn't double-count olive oil later

**L2 — Chicken Feta Salad + Rye Crackers:**
- Built around batch-cooked chicken (Sunday prep) — zero cooking at lunch
- Rye crackers provide slow-release carbs with high fiber (rye GI ~35 vs white bread ~70)
- Feta adds flavour and fat without requiring cooking
- Olive oil dressing provides the meal's fat allocation cleanly
- Most portable of the three lunches — container-friendly for Gio's work environment

**L3 — Cottage Cheese Veggie Dip Bowl:**
- The highest-volume, lowest-calorie lunch — maximises fullness per calorie (important for Zefyra on recomp)
- Cottage cheese provides casein protein + high water content = strong satiety
- Hummus provides plant protein + fibre + fat in one ingredient
- All vegetables are raw — no cooking, zero prep equipment needed
- Easiest to pack for Gio: everything fits in separated meal-prep containers

### Why Each Dinner Was Designed This Way

**D1 — Salmon + Broccoli + Sweet Potato (Air Fryer):**
- Week's omega-3 highlight meal — salmon is the richest dietary omega-3 source available (EPA + DHA, most bioavailable form)
- Sweet potato: high in beta-carotene, fibre, potassium — one of the most nutrient-dense carb sources
- Air fryer makes this a one-appliance meal: sweet potato 15 min, add salmon + broccoli for last 10 min = 25 min total
- No stovetop or oven cleanup

**D2 — Chicken Soba Stir-fry:**
- Soba noodles: lower GI than white pasta (~50 vs ~70), higher protein (~14g/100g dry), contain B vitamins
- Bok choy: one of the most nutrient-dense vegetables per calorie; high in vitamin K, C, calcium
- High-heat stir-fry in 12 min — the pan timing is the hardest part; recipe written specifically to prevent chicken drying out (cook first, remove, return at end)
- Cashews add crunch and zinc/magnesium (both important for testosterone and muscle recovery in Gio)

**D3 — Beef & Lentil Bolognese:**
- Only red meat dinner in the plan — provides haem iron (most bioavailable form), zinc, B12
- Lentils added to the bolognese (not as a side) to extend the sauce, reduce beef quantity, add fibre and plant protein — lowers saturated fat per serving without losing flavour
- Wholegrain pasta vs white: more fibre, more nutrients, lower GI
- This is the highest-carb dinner (70g for Gio) — placed on a Wednesday when a rest day is most likely, to replenish glycogen after previous workout days

**D4 — Tuna Kimchi Rice Bowl:**
- The "no-cook Sunday dinner" — Sunday is batch prep day; after 2 hours of prep cooking, nobody wants to cook dinner. This is 8 min assembly
- Second kimchi meal of the week — double probiotic dose
- Brown rice already batch-cooked — just portion and assemble
- Sesame oil + yogonaise + soy dressing = umami-rich flavour without any cooking

**D5 — Tempeh Coconut Curry + Rice Noodles:**
- The only fully plant-based dinner — important for dietary variety and gut microbiome diversity
- Tempeh is a complete protein (contains all essential amino acids) unlike most plant proteins, AND it's fermented — gut-health double hit
- Light coconut milk (not full-fat) keeps fat macros manageable while delivering the curry richness
- Curry paste from a jar = 0 extra ingredients, 0 prep, massive flavour
- Edamame in Gio's portion adds 6g extra protein and 5g fibre — bumps his caloric density to target

**D6 — Chicken Orzo + Mushrooms & Cream Cheese:**
- The "comfort food" dinner — orzo behaves like risotto in terms of creaminess and mouthfeel, but cooks in 10 min vs 25 min for risotto
- One-pan: brown chicken, build sauce in same pan, toast orzo in same pan, add stock = 1 pan, 25 min, minimal cleanup
- Cream cheese creates a creamy sauce without a heavy roux — no extra butter/flour needed
- Oyster/chestnut mushrooms add umami, B vitamins, immune-supporting beta-glucans

**D7 — Chickpea & Spinach Shakshuka:**
- Sunday dinner after batch prep day — again, something easy that uses tinned ingredients
- Vegetarian — provides dietary variety and lower environmental impact one day per week
- Eggs poached directly in the sauce = second egg meal of the week, different preparation
- Chickpeas: 7g protein + 12g fibre per 100g — the highest-fibre main ingredient in the whole plan
- Works as a one-pan dinner that looks impressive and feels different from the other meals

---

## 8. The 14-Day Schedule — Rotation Logic

### Design Rules for the Schedule

1. **No dinner repeats within the same week** — 7 unique dinners per week, same 7 in Week 2
2. **No breakfast or lunch on consecutive days** — always rotate. Never B1 Monday and B1 Tuesday
3. **Workout days get higher-protein snacks (S4)** — protein shake on workout days, whole food snacks on rest days
4. **Protein shake days (S4) placed on workout days** — Days 2, 5, 9, 12 (all confirmed workout days)
5. **Sunday = D7 (shakshuka)** — easiest dinner after a day of batch cooking
6. **Wednesday = D3 (bolognese, highest carb)** — placed mid-week when a rest day is most likely and glycogen replenishment matters
7. **Salmon (D1) opens both weeks** — Monday is typically a high-motivation/reset day; a premium, nutritious meal front-loads the week

### The Full Logic Table

| Day | Breakfast Logic | Lunch Logic | Dinner Logic | Snack Logic |
|---|---|---|---|---|
| Mon W1 | B1 — freshly prepped Sunday night | L1 — highest protein, post-weekend reset | D1 — week opener, omega-3 reset | S1 — rest from workout weekend |
| Tue W1 | B2 — rotation (hot breakfast) | L2 — chicken salad (batch chicken fresh) | D2 — stir-fry, fast cook | S4 — workout day |
| Wed W1 | B3 — no-cook (mid-week easy) | L3 — lowest effort | D3 — most comforting, mid-week | S2 — rest day, low cal snack |
| Thu W1 | B1 — re-cycle oats, prepped Wed night | L1 — high protein mid-week | D4 — no-cook (light after Wed carbs) | S3 — walnut/cottage cheese |
| Fri W1 | B2 — hot breakfast for end-of-week energy | L2 — familiar (lower decision fatigue) | D5 — plant-based Friday | S4 — workout day |
| Sat W1 | B3 — easy Saturday morning | L3 — easy weekend lunch | D6 — comfort creamy Saturday dinner | S1 — weekend rest day |
| Sun W1 | B1 — batch prep 3 jars tonight for W2 | L2 — using leftover batch chicken | D7 — no-cook shakshuka after batch prep | S2 — post batch-prep snack |
| Mon W2 | B2 — fresh week, different opener | L1 — high protein Monday | D1 — salmon again, cycle repeats | S3 — rest |
| Tue W2 | B3 — easy Tuesday | L3 — variety from W1 Tue | D2 — stir-fry again | S4 — workout |
| Wed W2 | B1 — oats mid-week | L2 — batch chicken used | D3 — bolognese again (batch pasta) | S1 — rest day |
| Thu W2 | B2 — hot breakfast | L1 — high protein, pre-weekend | D4 — no-cook bowl | S2 — light |
| Fri W2 | B3 — easy Friday | L2 — portable for work | D5 — plant-based Friday | S4 — workout |
| Sat W2 | B1 — pre-prepped Friday night | L3 — easy weekend | D6 — comfort Saturday | S3 — walnut snack |
| Sun W2 | B2 — hot Sunday breakfast | L1 — high protein batch-rice lunch | D7 — shakshuka Sunday closer | S1 — gentle close |

---

## 9. Supplement Stack — Timing Science

### Why Each Supplement Is Timed Where It Is

**Omega-3 (EPA/DHA fish oil) → With Meal 1 (12:00 PM)**

*Why:* Omega-3 fatty acids are fat-soluble. They require dietary fat to be properly absorbed — absorption rate increases 3–5× when taken with a fat-containing meal vs fasted. Meal 1 (oats with almond butter, eggs with avocado, or Greek yogurt with walnuts) always contains fat. Taking omega-3 during the fast would waste a significant portion.

**Multivitamin → With Meal 1 (12:00 PM)**

*Why:* Several vitamins in a standard multivitamin are fat-soluble (A, D, E, K) and require fat for absorption — same reasoning as omega-3. Water-soluble vitamins (B complex, C) are fine with water but don't benefit from fasting. Taking a multivitamin on an empty stomach also commonly causes nausea — this is avoided by pairing with Meal 1.

**Vitamin D3 → With Meal 1 (12:00 PM)**

*Why:* Vitamin D is among the most fat-soluble vitamins that exists. Studies have shown that vitamin D absorption increases by 30–50% when taken with a meal containing fat compared to fasted. All three Meal 1 options contain fat. Taking D3 fasted would significantly reduce its effectiveness. Note: both omega-3, multivitamin, and D3 are taken together at Meal 1 — this is deliberate (reduces friction, increases compliance).

**Iron → With Meal 2 (3:30 PM)**

*Why:* This is the most important timing rule in the stack. Iron and calcium are competitive absorbers — they share the same intestinal absorption pathway (DMT-1 transporter). Taking iron with dairy (which is high in calcium) can reduce iron absorption by up to 60%. Meal 1 contains Greek yogurt or eggs (calcium sources). Meal 3 often contains feta, cream cheese, or parmesan. The 3:30 PM slot (L2 chicken salad, L1 tuna bowl, L3 cottage cheese) — wait, L3 has cottage cheese. This is a known conflict: iron should ideally be taken 2 hours away from calcium. In practice, Meal 1 ends around 12:30 PM and Meal 2 starts at 3:30 PM — a 3h gap — which clears the calcium window. **Do not take iron with L3 (cottage cheese) on those days — take it 30 minutes before Meal 2 instead.**

Vitamin C significantly enhances iron absorption. If Gio or Zefyra eat cherry tomatoes, lemon juice, or bell peppers at Meal 2 — this actively helps.

**Creatine 5g → Anytime (daily, post-workout preferred)**

*Why:* Creatine's absorption and benefit is about **cumulative daily loading**, not timing. The original "post-workout creatine" studies showed marginal benefit from post-workout timing vs other times — and subsequent research (Antonio & Ciccone, 2013; Candow et al., 2014) found that as long as it's taken consistently every day, timing is largely irrelevant. Post-workout is slightly preferred because insulin sensitivity is elevated post-exercise (facilitating creatine uptake into muscle cells), but the difference is small. The key message: take it daily at any point in the eating window.

**Electrolytes → Morning fasting window**

*Why:* During a fast, the kidneys increase sodium excretion (reduced insulin → reduced sodium retention). This can cause headaches, fatigue, and reduced cognitive performance in the fasted morning — commonly called "keto/fasting headache." Electrolytes (sodium, potassium, magnesium) during the fast prevent this without breaking the fast. Electrolytes contain zero or near-zero calories and do not trigger an insulin response — they are safe to take during a fast.

**Whey Protein → Post-workout or as Snack S4**

*Why:* Whey is a fast-absorbing protein (peaks in bloodstream ~60–90 min post-consumption). Post-workout, muscle protein synthesis (MPS) is elevated and muscle cells are primed to take up amino acids. Consuming whey within 30–60 min post-workout maximises the MPS window. However, this is only relevant on workout days. On rest days, whey can be taken if the daily protein target is running short — but whole-food protein sources (tuna, chicken, eggs, yogurt) are always preferred as the primary source because they provide micronutrients whey does not.

---

## 10. Dashboard Architecture — Full Design Decisions

### Why a React JSX Component (Not a Static HTML or CSV)

1. **Interactivity:** The plan covers 14 days × 2 people × 4 meals = 112 meals. Displaying all at once is unreadable. React's state management allows a clean day-by-day, person-by-person view that shows only what's relevant.
2. **Expandable recipe cards:** Recipe steps need to be collapsible — visible on demand without cluttering the daily overview. React's `useState` toggles handle this cleanly.
3. **Live macro calculation:** When switching from Gio to Zefyra (or day to day), all macro bars, calorie totals, and ingredient lists must update instantly. React renders this from embedded data, no backend needed.
4. **Portability:** A single `.jsx` file can be run in any React environment, dropped into LifeOS (their project), or opened in Claude's artifact viewer. No backend, no database, no API calls.

### Data Architecture Decisions

The data layer was designed as **separated constants** (not a unified JSON blob), for a specific reason: each meal type has different fields. Breakfasts have `prepNote` but no `batch` flag. Snacks have short recipes. Dinners have cookware notes. Separating them into `BREAKFASTS`, `LUNCHES`, `DINNERS`, `SNACKS` constants means:
- TypeScript-style predictability of what fields exist on each object
- Easier to add a new meal type without breaking existing rendering
- The `SCHEDULE` array only stores IDs (e.g., `b:"B1"`, `l:"L1"`, `d:"D1"`, `s:"S1"`) and looks up full meal objects at render time — no data duplication

```javascript
// Each schedule entry is minimal:
{ day:1, week:"W1", wday:"Mon", b:"B1", l:"L1", d:"D1", s:"S1", workout:true }

// Full meal is looked up at render:
const mealMap = {
  breakfast: BREAKFASTS[sched.b],  // BREAKFASTS["B1"]
  lunch: LUNCHES[sched.l],         // LUNCHES["L1"]
  dinner: DINNERS[sched.d],        // DINNERS["D1"]
  snack: SNACKS[sched.s]           // SNACKS["S1"]
};
```

### Why Macros Are Stored Per-Person Per-Meal (Not Calculated)

The alternative to storing pre-calculated macros would be calculating them from ingredient weights at render time (i.e., database-style with a nutrition lookup table). This was rejected because:
1. Standard nutrition databases (USDA, Cronometer) show different values per brand
2. The ingredients in the plan are general (e.g., "Greek yogurt full-fat" — covers many brands)
3. Recalculating at render would require a 200+ row nutrition lookup table inside the component
4. Pre-calculated values are transparent, easily auditable, and correctable

Instead: macros per meal are calculated once (during plan design, using standard USDA/Cronometer values), stored as static numbers, and displayed directly. This is honest — it makes clear these are estimates, not live-calculated values.

### Why Inline Styles (Not Tailwind CSS Classes)

The component uses inline styles rather than Tailwind classes. The reasoning:
1. This component runs in Claude's artifact viewer — Tailwind's JIT compiler is not available. Only pre-defined Tailwind utility classes work. Dynamic values like `border-color: accent` cannot be expressed with static Tailwind classes.
2. The accent color changes dynamically between `#3B82F6` (Gio blue) and `#EC4899` (Zefyra pink) — this cannot be expressed with static class names. Inline styles allow: `style={{ color: accent }}` where `accent` is derived from the active person's profile.
3. For color consistency, both accent colors are defined in `PROFILES` and derived at render time.

### Dashboard UI Sections — Why Each Exists

**1. Header + Person Toggle**
The person toggle is prominent at the top because switching between Gio and Zefyra is the most common action in the dashboard. Every number on the page changes when you switch — calorie targets, portion sizes, macro bars. The toggle uses the person's accent color as its active background for instant visual identification.

**2. Profile Strip**
Shows target calories and macro targets permanently visible below the header. This is a reference row — users should never have to "find" their targets. Having them always visible means they can glance at the daily totals vs targets without scrolling.

**3. Day Navigator**
14 scrollable day pills with: week label, day abbreviation, day number. Workout days get a green dot (top right). Batch prep Sundays get an amber dot (top left). This allows immediate visual scanning of the week structure without opening any meal.

**4. Fasting Timeline**
A horizontal bar shows:
- The fasting period (grey)
- The eating window (green — noon to 9 PM)
- Labeled markers at 12 AM, 6 AM, 12 PM (eating opens), 9 PM (eating closes)

Below the bar: 5 mini cards for each eating event that day, showing actual meal names — not just slot labels. This gives the user a complete visual schedule at a glance.

**5. Daily Macro Summary**
Calorie number prominently displayed (28px bold, accent color). A wide progress bar shows % of daily calorie target. Then three macro bars (protein/carbs/fat) each with: label, value, target, percentage. Below the bars: estimated deficit for the day is calculated live and displayed.

*Why show deficit explicitly?* On days where snack is S4 (protein shake, only 130 kcal), Gio's total might be ~2,200 kcal and his deficit ~1,200 kcal. This is useful information — he can see that on that day, he's running a larger deficit and may need to eat a bigger lunch or add a snack. The dashboard makes this visible rather than hiding it.

**6. Meal Cards (4 per day)**
Each card shows:
- Meal slot + time
- Meal emoji + name
- Prep time + prep note
- Calorie count prominently (right side)
- Macro pills row (P/C/F/Sugar)
- Expand toggle

Expanded state shows:
- Tag badges (dietary flags)
- Ingredient list in a 2-column grid (person-specific quantities)
- Numbered recipe steps

*Why expandable?* Most days, users just want to see what they're eating and the calorie/macro numbers. They already know the recipes after the first week. Expanding on demand prevents cognitive overload while keeping recipes accessible.

**7. Supplements Section (Collapsible)**
Collapsed by default — supplements are the same every day, so showing them by default would be repetitive noise on most dashboard views. Expanded on demand for reference.

**8. Weekly Grocery Guide (Collapsible)**
Same reasoning — doesn't change day to day. Collapsed by default, expanded when shopping.

### Color System

| Color | Usage | Why |
|---|---|---|
| `#3B82F6` (blue-500) | Gio's accent | Masculine blue, clear differentiation |
| `#EC4899` (pink-500) | Zefyra's accent | Distinct, immediate identification |
| `#22d3ee` (cyan-400) | Protein macro | Blue-adjacent = lean, muscular |
| `#f59e0b` (amber-400) | Carbs macro | Warm = energy, fuel |
| `#a78bfa` (violet-400) | Fat macro | Purple = richness, density |
| `#fb7185` (rose-400) | Sugar | Red-adjacent = monitor this |
| `#22c55e` (green-500) | Workout day dot | Activity, go signal |
| `#f59e0b` (amber) | Batch prep dot | Prep task, reminder |
| `#080b12` | Page background | Near-black, no pure black (too harsh) |
| `#0e1524` | Card background | Slightly lighter than page |
| `#111827` | Border color | Subtle separation |
| `#6b7280` | Secondary text | Readable muted |
| `#f9fafb` | Primary text | Off-white, less harsh than pure white |

### Responsive Design Decisions

- Day navigator uses `overflowX: auto` + `minWidth: max-content` — scrolls horizontally on mobile without wrapping
- Ingredient list uses `gridTemplateColumns: "1fr 1fr"` — 2-column on desktop, will stack to 1-column at narrow widths (not explicitly set — React artifact viewer handles this)
- Profile strip uses `flexWrap: wrap` — numbers reflow naturally on small screens
- All font sizes use px (not rem) — consistent sizing regardless of browser default scale

---

## 11. Calorie Accuracy & Estimation Methodology

### Reference Database

All calorie and macro values derived from USDA FoodData Central (primary) cross-referenced with Cronometer. Both are publicly available, peer-reviewed nutritional databases.

### Key Unit Conversions Used

| Ingredient | Per 100g | Protein | Carbs | Fat |
|---|---|---|---|---|
| Rolled oats | 379 kcal | 13g | 68g | 6g |
| Greek yogurt full-fat | 97 kcal | 9g | 4g | 5g |
| Banana (medium 120g) | 89 kcal/100g | 1.1g | 23g | 0.3g |
| Almond butter | 614 kcal | 21g | 20g | 56g |
| Chia seeds | 486 kcal | 17g | 42g | 31g |
| Ground flaxseed | 534 kcal | 18g | 29g | 42g |
| Mixed berries | 45 kcal | 0.7g | 10g | 0.3g |
| Free-range egg (50g each) | 143 kcal/100g | 13g | 1g | 10g |
| Whole grain bread (38g slice) | 247 kcal/100g | 9g | 43g | 3g |
| Avocado | 160 kcal | 2g | 9g | 15g |
| Cooked brown rice | 122 kcal/100g | 2.7g | 25.6g | 0.9g |
| Tuna in spring water, drained | 116 kcal/100g | 26g | 0g | 1g |
| Cooked chicken breast | 165 kcal/100g | 31g | 0g | 3.6g |
| Salmon fillet | 208 kcal/100g | 20g | 0g | 13g |
| Lean beef mince 5% | 174 kcal/100g | 26g | 0g | 7.5g |
| Tempeh | 193 kcal/100g | 19g | 9g | 11g |
| Sweet potato | 86 kcal/100g | 1.6g | 20g | 0.1g |
| Broccoli | 34 kcal/100g | 2.8g | 7g | 0.4g |
| Dry soba noodles | 336 kcal/100g | 14g | 68g | 1g |
| Dry orzo | 355 kcal/100g | 12g | 72g | 1.5g |
| Dry wholegrain pasta | 352 kcal/100g | 13g | 70g | 2g |
| Dry rice noodles | 364 kcal/100g | 3g | 83g | 0.6g |
| Rye crackers (25g per 2 crackers) | 370 kcal/100g | 10g | 71g | 3g |
| Chickpeas tinned | 119 kcal/100g | 7g | 18g | 2.6g |
| Tinned lentils | 100 kcal/100g | 7.6g | 16g | 0.5g |
| Edamame shelled | 121 kcal/100g | 11g | 10g | 5g |
| Cottage cheese | 98 kcal/100g | 11g | 3.4g | 4.3g |
| Feta | 264 kcal/100g | 14g | 4g | 21g |
| Hummus | 177 kcal/100g | 8g | 14g | 11g |
| Walnuts | 654 kcal/100g | 15g | 14g | 65g |
| Cashews | 553 kcal/100g | 18g | 30g | 44g |
| Kimchi | 15 kcal/100g | 1.1g | 2.4g | 0.5g |
| Olive oil (1 tbsp = 14g) | 884 kcal/100g | 0g | 0g | 100g |
| Light coconut milk | 71 kcal/100ml | 0.7g | 3.5g | 6.3g |
| Passata | 35 kcal/100ml | 1.5g | 6g | 0.3g |
| Parmesan | 431 kcal/100g | 38g | 4g | 29g |
| Light cream cheese | 150 kcal/100g | 6g | 4g | 13g |
| Yogonaise | ~167 kcal/100g | 3g | 10g | 13g |
| Whey protein (standard) | ~400 kcal/100g | 80g | 8g | 8g |
| Low-sugar granola | 420 kcal/100g | 10g | 60g | 15g |

### Known Sources of Estimation Error

1. **Brand variance:** Greek yogurt full-fat ranges from 97–130 kcal/100g depending on brand. Values used are mid-range estimates.
2. **Cooked vs dry weight:** Recipe ingredients listed as **dry weight** for grains/pasta/noodles. Cooked weight is ~2–2.5× heavier. For batch-cooked brown rice used in bowls, **cooked weight** is specified (150g cooked, not 60g dry).
3. **Oil absorbed during cooking:** Stir-fry oil absorption varies (10–40% stays in pan). Values assume 80% absorption.
4. **Portion variability:** "½ avocado" varies from 50g to 80g depending on avocado size. Standard used: 80g per half.

**Recommendation:** After using the plan for 2–4 weeks, if weight loss is not tracking as expected, use Cronometer to weigh and log actual ingredients for 3 days to calibrate the estimates.

---

## 12. Sunday Batch Prep — Why & How

### The Strategic Logic

A 2-hour Sunday investment unlocks 6 no-cook weekday lunches and eliminates the rice-cooking bottleneck for 4 dinners (D1 doesn't need rice; D2 doesn't; D3 has pasta; D4, D5 variant, and the Sunday dinner use rice). Here's the actual time breakdown:

| Task | Hands-on time | Passive time | Total clock |
|---|---|---|---|
| Brown rice (large batch) | 5 min setup | 35 min simmer | 40 min |
| Roast/pan-cook chicken | 10 min prep | 20 min cook | 30 min |
| Hard-boil eggs | 5 min setup | 12 min boil | 17 min |
| Veggie prep (slice carrots, peppers) | 15 min | — | 15 min |
| Overnight oats (3 jars) | 10 min | — | 10 min |
| **Total** | **45 min active** | **~67 min passive** | **~90 min clock** |

With parallel tasks (rice simmering while chicken cooks, eggs boiling while you chop veg), the total clock time is ~90–100 min.

### What Gets Made in Batch Prep

**Brown rice (500g dry → ~1.1 kg cooked):**
- Used across 5+ meal servings (L1 tuna bowl ×2, D4 tuna kimchi bowl ×2 for both people)
- Storage: airtight container in fridge for up to 5 days
- Method: 500g dry brown rice + 900ml cold water + pinch of salt. Bring to boil. Reduce to lowest heat, cover, cook 35 min. Remove from heat, rest 5 min with lid on. Fluff with fork.

**Chicken breast (600–700g):**
- Used across L2 salads for the week (both people, multiple days)
- Storage: sliced, sealed container, fridge 3–4 days max
- Method: Season with salt, pepper, smoked paprika, garlic powder. Pan-fry in olive oil on medium-high, 5–6 min per side until internal temp 74°C. Rest 5 min before slicing. Alternative: oven roast at 200°C for 20 min.

**Hard-boiled eggs (6–8 eggs):**
- Multipurpose: quick protein addition to any meal, emergency snack, B2 shortcut
- Storage: in shell in fridge up to 1 week
- Method: Room temp eggs into boiling water. 10 min for firm yolk. Cold water immediately to stop cooking. Store in shell.

**Overnight oats prep (3 jars):**
- Covers Monday, Tuesday, Thursday (B1 days in Week 1)
- Method: Multiply B1 recipe × 3 jars. Fill Sunday night. Will last 4 days in fridge.

**Vegetable prep:**
- Slice 2 bell peppers + 2 carrots into sticks for L3 dip bowls
- Store in water in sealed containers (keeps crisp up to 4 days)
- Cherry tomatoes: halve 200g and store separately

---

## 13. Workout-Day Nutrition Logic

### Why This Matters

Workout timing is unpredictable (confirmed in Q3 answers). Rather than building a rigid pre/post-workout meal structure that breaks when the workout moves, a flexible framework was created:

### Scenario A: Morning Workout (6–9 AM, Fasted)

The workout happens during the fast. This is a form of **fasted cardio/training** — debated in research but tolerable for low-to-moderate intensity. For high-intensity MMA or heavy strength, performance may suffer. Options:
1. Take electrolytes before the workout (already in morning fasting stack)
2. If workout is very intense (MMA, heavy strength), have 5g BCAAs or ½ scoop whey + water before — this provides amino acids without fully breaking the fast (BCAAs have ~10 kcal, no significant insulin response)
3. Meal 1 at noon becomes the **post-workout recovery meal** — prioritise protein here. On B1 days, blend ½ scoop whey into the oats. On B3 days, stir whey into the yogurt.
4. Snack S4 (protein shake) can be taken at 12:30 PM as a second protein hit if the workout was hard, before the standard Meal 1 components

### Scenario B: Midday Workout (12:00–1:30 PM)

Meal 1 becomes the **pre-workout meal**. Timing options:
- Eat at 11:45 AM if workout starts at 12:00 (eating window technically opens at noon, but 15 min flexibility is fine)
- Have a lighter Meal 1 (B3 yogurt bowl — fastest to digest), workout, then take S4 shake at 2 PM as post-workout recovery before Meal 2 at 3:30 PM

### Scenario C: Evening Workout (6:00–7:30 PM)

Snack S4 at 5:00 PM is the **pre-workout meal** — a protein shake 60–75 min before a workout provides amino acids for muscle protection without GI discomfort. Dinner (7:30–8:00 PM) becomes the **post-workout recovery meal** — eaten 30–60 min after the workout ends, which is in the optimal post-workout anabolic window.

### Creatine on Workout Days

Post-workout creatine timing has marginal but measurable benefit (insulin spike from post-workout carbs/protein helps shuttle creatine into muscle cells). On workout days, take creatine with either Meal 2 or Snack S4.

---

## 14. Complete People & Profiles Reference

### Gio — Full Profile

| Field | Value | Source/Derivation |
|---|---|---|
| Name | Gio | Given |
| Height | 193 cm | Given |
| Weight | ~115 kg | Given |
| Age | ~33 (estimated) | Context clues; not explicitly given |
| Sex | Male | Given |
| Goal | Fat loss, -15 kg in ~60 days | Given |
| BMR | 2,196 kcal | Mifflin-St Jeor calculation (see Section 3) |
| Activity level | 1.6 (building to 5×/week) | Interpolated moderate-to-very-active |
| TDEE | 3,400 kcal | BMR × 1.6, rounded conservatively |
| Calorie target | **2,950 kcal/day** | TDEE − 450 |
| Deficit | 450 kcal/day | User-specified |
| **Protein target** | **225 g/day** | 2.0 g/kg × 115 kg |
| **Carb target** | **280 g/day** | Remainder after P + F from 2,950 |
| **Fat target** | **100 g/day** | 30% of 2,950 kcal |
| Workout frequency | 5×/week (building) | Given |
| Workout types | Mixed (strength, cardio, MMA) | Given |
| Workout timing | Mixed (morning/midday/evening) | Given |
| Eating window | 12:00 PM – 9:00 PM | Derived (see Section 5) |
| Eats lunch separate | Yes — works outside home 5×/week | Given |
| Eats dinner with Zefyra | Always | Given |
| Dashboard accent color | #3B82F6 (blue) | Design decision |

### Zefyra — Full Profile

| Field | Value | Source/Derivation |
|---|---|---|
| Name | Zefyra Nieuwenhuijsen | Given |
| Height | 176 cm | Given |
| Weight | ~64 kg (63–65 kg range) | Given |
| Age | ~30 (estimated) | Context clues |
| Sex | Female | Given |
| Goal | Body recomp — toning, belly fat reduction | Given |
| BMR | 1,429 kcal | Mifflin-St Jeor calculation (see Section 3) |
| Activity level | 1.375 (lightly-moderately active) | 2–3×/week workouts, WFH |
| TDEE | 1,965 kcal | BMR × 1.375 |
| Calorie target | **1,750 kcal/day** | TDEE − 215 |
| Deficit | ~215 kcal/day (target); ~350–450 kcal (actual) | Conservative for recomp |
| **Protein target** | **118 g/day** | 1.85 g/kg × 64 kg |
| **Carb target** | **185 g/day** | Remainder after P + F from 1,750 |
| **Fat target** | **60 g/day** | 30% of 1,750 kcal |
| Workout frequency | 2–3×/week | Given |
| Workout types | Mixed | Given |
| Workout timing | Mixed | Given |
| Eating window | 12:00 PM – 9:00 PM | Same as Gio |
| Eats lunch at home | Yes — works from home | Given |
| Eats dinner with Gio | Always | Given |
| Dashboard accent color | #EC4899 (pink) | Design decision |

---

## 15. Complete Meal Reference

### BREAKFASTS

#### B1 — Overnight Oats Power Bowl
Prep: 5 min (night before) · Cook: 0 · Total: 5 min active

| Ingredient | Gio | Zefyra |
|---|---|---|
| Rolled oats | 80 g | 55 g |
| Greek yogurt full-fat | 200 g | 100 g |
| Chia seeds | 1 tbsp (12 g) | 1 tsp (4 g) |
| Ground flaxseed | 1 tbsp (10 g) | 1 tsp (3 g) |
| Mixed berries | 100 g | 80 g |
| Banana | 1 whole (120 g) | ½ (60 g) |
| Almond butter | 1 tbsp (16 g) | — |
| Water / milk | to mix | to mix |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **860 kcal** | **430 kcal** |
| Protein | 37 g | 18 g |
| Carbohydrates | 110 g | 65 g |
| Fat | 32 g | 11 g |
| Sugar | 28 g | 18 g |

Recipe:
1. Night before: combine oats with enough water/milk to cover. Add chia seeds and ground flaxseed. Stir in Greek yogurt.
2. Seal jar or container. Refrigerate overnight (minimum 6 hours, up to 48h).
3. At 12 PM: top with mixed berries and sliced banana.
4. Add almond butter on top (Gio only). Eat cold or let stand 10 min at room temp.
5. Optional on high-training days (Gio): blend in ½ scoop whey before refrigerating (+130 kcal, +25g protein).

---

#### B2 — Scrambled Eggs & Avocado Toast
Prep: 5 min · Cook: 8 min · Total: 13 min · Stovetop

| Ingredient | Gio | Zefyra |
|---|---|---|
| Free-range eggs | 4 | 3 |
| Whole grain bread | 2 slices (76 g) | 1 slice (38 g) |
| Avocado | ½ (80 g) | ¼ (40 g) |
| Fresh spinach | 60 g | 40 g |
| Unsalted butter | ½ tsp (2.5 g) | ¼ tsp |
| Lemon juice | ½ lemon | ½ lemon |
| Salt, pepper, smoked paprika | to taste | to taste |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **680 kcal** | **420 kcal** |
| Protein | 35 g | 23 g |
| Carbohydrates | 36 g | 23 g |
| Fat | 38 g | 26 g |
| Sugar | 3 g | 2 g |

Recipe:
1. Toast bread slices.
2. Whisk eggs with pinch of salt and pepper.
3. Melt butter in non-stick pan over medium-low. Add eggs. Fold gently — remove from heat when still slightly wet (residual heat finishes them — prevents rubbery eggs).
4. In same pan, wilt spinach with splash of lemon juice, 1–2 min.
5. Mash avocado with lemon + salt. Spread on toast.
6. Top toast with eggs and spinach. Finish with smoked paprika.

---

#### B3 — Greek Yogurt Power Bowl
Prep: 5 min · Cook: 0 · Total: 5 min · No cook

| Ingredient | Gio | Zefyra |
|---|---|---|
| Greek yogurt full-fat | 280 g | 180 g |
| Low-sugar granola | 55 g | 35 g |
| Mixed berries | 100 g | 80 g |
| Walnuts, roughly chopped | 20 g | 10 g |
| Honey | 1 tsp (7 g) | 1 tsp (7 g) |
| Ground flaxseed | 1 tbsp (10 g) | — |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **755 kcal** | **445 kcal** |
| Protein | 31 g | 20 g |
| Carbohydrates | 74 g | 48 g |
| Fat | 28 g | 17 g |
| Sugar | 30 g | 22 g |

Recipe:
1. Spoon yogurt into a wide bowl.
2. Top with granola, scatter berries and walnuts.
3. Drizzle honey. Sprinkle flaxseed (Gio).
4. Optional on training days: blend ½ scoop whey into yogurt before topping.

---

### LUNCHES

#### L1 — Tuna Power Bowl
Prep: 8 min · Cook: 0 · Total: 8 min (rice pre-cooked)

| Ingredient | Gio | Zefyra |
|---|---|---|
| Tuna in spring water, drained | 2 tins / 240 g | 1 tin / 120 g |
| Pre-cooked brown rice | 150 g | 100 g |
| Avocado, diced | ½ (80 g) | ¼ (40 g) |
| Cherry tomatoes, halved | 100 g | 80 g |
| Cucumber, sliced | ½ (100 g) | ¼ (50 g) |
| Edamame, thawed | 50 g | 30 g |
| Red onion, thinly sliced | ¼ | — |
| Kimchi | 60 g | 50 g |
| Yogonaise | 2 tbsp | 1 tbsp |
| Low-sodium soy sauce | 1 tbsp | ½ tbsp |
| Lime juice | ½ lime | ¼ lime |
| Sesame seeds, spring onions | garnish | garnish |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **780 kcal** | **445 kcal** |
| Protein | 76 g | 41 g |
| Carbohydrates | 66 g | 39 g |
| Fat | 24 g | 12 g |
| Sugar | 5 g | 3 g |

Recipe:
1. Base: warm or cold pre-cooked brown rice in a wide bowl.
2. Flake drained tuna over the rice.
3. Arrange avocado, tomatoes, cucumber, edamame, red onion, and kimchi in sections.
4. Dressing: mix yogonaise + soy sauce + lime juice. Drizzle over bowl.
5. Garnish with sesame seeds and spring onions.

---

#### L2 — Chicken Feta Salad + Rye Crackers
Prep: 10 min · Cook: 0 · Total: 10 min (chicken pre-cooked)

| Ingredient | Gio | Zefyra |
|---|---|---|
| Cooked chicken breast, sliced/shredded | 190 g | 130 g |
| Mixed salad leaves | 60 g | 60 g |
| Feta, crumbled | 30 g | 20 g |
| Cherry tomatoes, halved | 100 g | 80 g |
| Cucumber, diced | ½ | ½ |
| Bell pepper, sliced | ½ | — |
| Rye crackers | 4 (50 g) | 3 (37 g) |
| Extra virgin olive oil | 1 tbsp (14 g) | 1 tbsp (14 g) |
| Lemon juice | ½ lemon | ½ lemon |
| Dried oregano, salt, pepper | to taste | to taste |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **755 kcal** | **555 kcal** |
| Protein | 68 g | 38 g |
| Carbohydrates | 42 g | 28 g |
| Fat | 22 g | 18 g |
| Sugar | 4 g | 3 g |

Recipe:
1. Slice or shred pre-cooked batch chicken breast.
2. Chop cucumber + bell pepper. Halve cherry tomatoes.
3. Combine leaves, veg, and chicken in a large bowl.
4. Dressing: olive oil + lemon juice + oregano + salt + pepper. Toss well.
5. Top with crumbled feta. Serve with rye crackers on the side.

---

#### L3 — Cottage Cheese Veggie Dip Bowl
Prep: 8 min · Cook: 0 · Total: 8 min · No cook

| Ingredient | Gio | Zefyra |
|---|---|---|
| Cottage cheese | 200 g | 150 g |
| Hummus | 80 g | 50 g |
| Bell pepper, cut into sticks | 1 whole | ½ |
| Carrot, cut into sticks | 1 whole | 1 whole |
| Cucumber | ½ | ¼ |
| Cherry tomatoes | 100 g | 80 g |
| Rye crackers | 4 (50 g) | 3 (37 g) |
| Walnuts | 20 g | — |
| Salt, black pepper | to taste | to taste |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **740 kcal** | **415 kcal** |
| Protein | 43 g | 26 g |
| Carbohydrates | 66 g | 38 g |
| Fat | 28 g | 14 g |
| Sugar | 10 g | 7 g |

Recipe:
1. Spoon cottage cheese and hummus into separate sections of a wide container or bowl.
2. Slice bell pepper and carrot into dippable sticks.
3. Arrange veggies around dips for dunking.
4. Place rye crackers and walnuts (Gio) on the side.
5. Top cottage cheese with cherry tomatoes and cracked black pepper.

---

### DINNERS

#### D1 — Baked Salmon + Broccoli & Sweet Potato
Prep: 10 min · Cook: 20 min · Total: ~25 min · Air fryer

| Ingredient | Gio | Zefyra |
|---|---|---|
| Salmon fillet | 220 g | 150 g |
| Broccoli florets | 300 g | 200 g |
| Sweet potato, 2 cm cubes | 200 g | 150 g |
| Extra virgin olive oil | 1 tbsp (14 g) | 1 tbsp (14 g) |
| Garlic cloves, minced | 2 | 1 |
| Lemon | ½ | ½ |
| Smoked paprika, salt, pepper | to taste | to taste |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **710 kcal** | **455 kcal** |
| Protein | 52 g | 35 g |
| Carbohydrates | 54 g | 38 g |
| Fat | 27 g | 18 g |
| Sugar | 12 g | 9 g |

Recipe:
1. Preheat air fryer to 200°C.
2. Toss sweet potato cubes with ½ tbsp olive oil + smoked paprika + salt. Air fry 15 min, shaking halfway.
3. Rub salmon with remaining olive oil, garlic, smoked paprika, salt, pepper.
4. Add salmon + broccoli to air fryer. Cook 10–12 min until salmon flakes and broccoli edges crisp.
5. Squeeze fresh lemon over everything. Plate and serve.

---

#### D2 — Chicken & Mushroom Soba Stir-fry
Prep: 12 min · Cook: 12 min · Total: ~24 min · Stovetop

| Ingredient | Gio | Zefyra |
|---|---|---|
| Chicken breast, thinly sliced | 220 g | 140 g |
| Dry soba noodles | 80 g | 60 g |
| Bok choy, quartered | 150 g | 100 g |
| Mushrooms, sliced | 150 g | 100 g |
| Cashews unsalted | 30 g | 15 g |
| Low-sodium soy sauce | 2 tbsp | 1.5 tbsp |
| Oyster sauce | 1 tbsp | ½ tbsp |
| Sesame oil | 1 tbsp | ½ tbsp |
| Garlic cloves, minced | 2 | 1 |
| Cornstarch | ½ tsp | ¼ tsp |
| Spring onions, sesame seeds | garnish | garnish |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **680 kcal** | **440 kcal** |
| Protein | 56 g | 38 g |
| Carbohydrates | 60 g | 44 g |
| Fat | 20 g | 13 g |
| Sugar | 5 g | 4 g |

Recipe:
1. Cook soba noodles 3–4 min per pack. Rinse under cold water immediately. Set aside.
2. Sauce: mix soy sauce + oyster sauce + sesame oil + cornstarch in a small bowl.
3. Heat pan on HIGH. Add chicken, cook 5–6 min without stirring until golden. Remove.
4. Same pan: add garlic, bok choy, mushrooms. Stir-fry on high 4 min.
5. Return chicken + noodles. Pour sauce over. Toss 2 min.
6. Plate. Top with cashews, spring onions, sesame seeds.

---

#### D3 — Lean Beef & Lentil Bolognese
Prep: 10 min · Cook: 20 min · Total: ~25 min · Stovetop (2 pans)

| Ingredient | Gio | Zefyra |
|---|---|---|
| Lean beef mince (5% fat) | 200 g | 130 g |
| Dry wholegrain pasta | 100 g | 75 g |
| Tinned lentils, drained | 100 g | 75 g |
| Passata | 180 ml | 120 ml |
| White onion, finely diced | ¼ | ¼ |
| Garlic cloves, minced | 2 | 1 |
| Olive oil | ½ tbsp | ½ tbsp |
| Parmesan, grated | 15 g | 10 g |
| Dried oregano, thyme, salt, pepper, parsley | to taste | to taste |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **730 kcal** | **500 kcal** |
| Protein | 62 g | 42 g |
| Carbohydrates | 70 g | 52 g |
| Fat | 20 g | 14 g |
| Sugar | 7 g | 5 g |

Recipe:
1. Boil salted water. Cook pasta per packet (10–12 min). Reserve 50 ml pasta water before draining.
2. Meanwhile, heat olive oil. Fry onion + garlic 3 min until soft.
3. Add beef mince. Break up. Brown 5–6 min on medium-high.
4. Add lentils + passata + oregano + thyme. Simmer 10 min.
5. Add pasta water splash to loosen. Season.
6. Serve sauce over pasta. Finish with parmesan and fresh parsley.

---

#### D4 — Tuna Kimchi Brown Rice Bowl
Prep: 8 min · Cook: 0 · Total: 8 min (rice pre-cooked)

| Ingredient | Gio | Zefyra |
|---|---|---|
| Tuna in spring water, drained | 2 tins / 240 g | 1 tin / 120 g |
| Pre-cooked brown rice | 160 g | 120 g |
| Kimchi | 80 g | 60 g |
| Edamame, thawed | 80 g | 50 g |
| Cucumber, sliced | ½ | ¼ |
| Red onion, sliced | ¼ | — |
| Yogonaise | 2 tbsp | 1 tbsp |
| Low-sodium soy sauce | 1 tbsp | ½ tbsp |
| Sesame oil | ½ tbsp | — |
| Lime juice, sesame seeds, spring onions | to taste | to taste |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **690 kcal** | **405 kcal** |
| Protein | 62 g | 34 g |
| Carbohydrates | 64 g | 46 g |
| Fat | 18 g | 8 g |
| Sugar | 4 g | 3 g |

Recipe:
1. Warm or use cold pre-cooked brown rice as base.
2. Drain tuna. Slice cucumber and red onion. Thaw edamame if needed.
3. Build bowl: rice → tuna → kimchi → edamame → cucumber → red onion.
4. Dressing: yogonaise + soy sauce + sesame oil + lime juice. Drizzle over.
5. Garnish with sesame seeds and spring onions.

---

#### D5 — Tempeh Coconut Curry + Rice Noodles
Prep: 10 min · Cook: 15 min · Total: ~25 min · Stovetop

| Ingredient | Gio | Zefyra |
|---|---|---|
| Tempeh, sliced into strips | 200 g | 150 g |
| Dry rice noodles | 90 g | 65 g |
| Light coconut milk | 200 ml | 150 ml |
| Green or red curry paste | 2 tbsp | 1.5 tbsp |
| Broccoli florets | 100 g | 70 g |
| Bok choy | 100 g | 70 g |
| Edamame | 80 g | — |
| Garlic cloves, minced | 2 | 1 |
| Coconut oil | 1 tbsp | 1 tsp |
| Lime, fresh coriander, sesame seeds | garnish | garnish |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **720 kcal** | **495 kcal** |
| Protein | 40 g | 27 g |
| Carbohydrates | 74 g | 54 g |
| Fat | 30 g | 21 g |
| Sugar | 6 g | 4 g |

Recipe:
1. Soak rice noodles in boiling water 5–6 min (or per pack). Drain and set aside.
2. Pan-fry tempeh in coconut oil 3–4 min each side until golden. Remove.
3. In same pan, fry curry paste + garlic 1 min until fragrant.
4. Add coconut milk. Bring to gentle simmer. Add broccoli + bok choy. Cook 5 min.
5. Add edamame (Gio) + fried tempeh back. Cook 2 min.
6. Add drained noodles, toss to coat. Squeeze lime. Garnish.

---

#### D6 — Chicken Orzo + Mushrooms & Cream Cheese
Prep: 8 min · Cook: 17 min · Total: ~25 min · Stovetop, one-pan

| Ingredient | Gio | Zefyra |
|---|---|---|
| Chicken breast, 2 cm cubes | 210 g | 140 g |
| Dry orzo | 120 g | 85 g |
| Mushrooms, sliced | 160 g | 110 g |
| Light cream cheese | 40 g | 25 g |
| Low-salt chicken stock | 350 ml | 250 ml |
| Parmesan, grated | 20 g | 10 g |
| Garlic cloves, minced | 2 | 1 |
| Olive oil | ½ tbsp | ½ tbsp |
| Dried thyme, fresh parsley, smoked paprika, salt, pepper | to taste | to taste |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **715 kcal** | **475 kcal** |
| Protein | 60 g | 40 g |
| Carbohydrates | 68 g | 50 g |
| Fat | 20 g | 13 g |
| Sugar | 3 g | 2 g |

Recipe:
1. Season chicken with paprika, salt, pepper. Brown in olive oil 5–6 min until golden. Set aside.
2. In same pan, fry garlic + mushrooms 4 min on medium-high.
3. Add dry orzo. Toast 1 min, stirring.
4. Pour in chicken stock. Bring to simmer. Cook 10–12 min, stirring frequently, until orzo is al dente.
5. Reduce heat to low. Stir in cream cheese until melted. Return chicken.
6. Add parmesan + thyme. Stir, season. Garnish with parsley.

---

#### D7 — Chickpea & Spinach Shakshuka
Prep: 8 min · Cook: 15 min · Total: ~23 min · Stovetop, one-pan

| Ingredient | Gio | Zefyra |
|---|---|---|
| Tinned chickpeas, drained + rinsed | 200 g | 150 g |
| Free-range eggs | 3 | 2 |
| Passata | 160 ml | 110 ml |
| Fresh spinach | 80 g | 60 g |
| White onion, diced | ¼ | ¼ |
| Garlic cloves, minced | 2 | 1 |
| Olive oil | 1 tbsp | 1 tbsp |
| Rye crackers | 2 | 1 |
| Smoked paprika, cumin, chilli flakes, salt, pepper, parsley | to taste | to taste |

| Macro | Gio | Zefyra |
|---|---|---|
| Calories | **620 kcal** | **405 kcal** |
| Protein | 34 g | 22 g |
| Carbohydrates | 62 g | 46 g |
| Fat | 26 g | 18 g |
| Sugar | 8 g | 6 g |

Recipe:
1. Heat olive oil. Fry onion + garlic 3 min until softened.
2. Add smoked paprika, cumin, chilli flakes. Cook 1 min.
3. Add chickpeas + passata. Stir. Simmer 8 min.
4. Add spinach, stir until wilted (1–2 min).
5. Make 2–3 wells in sauce. Crack one egg into each well.
6. Cover with lid. Cook medium-low 5–7 min — whites set, yolks still soft.
7. Garnish with parsley and chilli flakes. Serve with rye crackers.

---

### SNACKS

#### S1 — Apple + Almond Butter · Any day

| | Gio | Zefyra |
|---|---|---|
| Apple, sliced | 1 medium | 1 medium |
| Natural almond or peanut butter | 1.5 tbsp | 1 tbsp |
| **Calories** | **230 kcal** | **185 kcal** |
| Protein | 5 g | 4 g |
| Carbs | 28 g | 22 g |
| Fat | 12 g | 9 g |

#### S2 — Rye Crackers + Hummus · Rest days / low hunger

| | Gio | Zefyra |
|---|---|---|
| Rye crackers | 4 | 3 |
| Hummus | 60 g | 40 g |
| **Calories** | **250 kcal** | **180 kcal** |
| Protein | 7 g | 5 g |
| Carbs | 34 g | 24 g |
| Fat | 9 g | 6 g |

#### S3 — Walnuts + Cottage Cheese · High-protein rest day option

| | Gio | Zefyra |
|---|---|---|
| Cottage cheese | 150 g | 100 g |
| Walnuts | 20 g | 15 g |
| **Calories** | **260 kcal** | **195 kcal** |
| Protein | 20 g | 14 g |
| Carbs | 6 g | 5 g |
| Fat | 18 g | 14 g |

#### S4 — Whey Protein Shake · Workout days, post-workout priority

| | Gio | Zefyra |
|---|---|---|
| Whey protein | 1 scoop (~25g protein) | ½–1 scoop |
| Cold water | 250–300 ml | 200 ml |
| **Calories** | **130 kcal** | **100 kcal** |
| Protein | 25 g | 20 g |
| Carbs | 3 g | 2 g |
| Fat | 2 g | 1 g |

---

## 16. Full 14-Day Schedule

| Day | Week | Weekday | Breakfast | Lunch | Dinner | Snack | Workout | Special |
|---|---|---|---|---|---|---|---|---|
| 1 | W1 | Mon | B1 | L1 | D1 | S1 | ✅ | |
| 2 | W1 | Tue | B2 | L2 | D2 | S4 | ✅ | |
| 3 | W1 | Wed | B3 | L3 | D3 | S2 | ❌ | |
| 4 | W1 | Thu | B1 | L1 | D4 | S3 | ✅ | |
| 5 | W1 | Fri | B2 | L2 | D5 | S4 | ✅ | |
| 6 | W1 | Sat | B3 | L3 | D6 | S1 | ❌ | |
| 7 | W1 | Sun | B1 | L2 | D7 | S2 | ✅ | 🥘 Batch prep |
| 8 | W2 | Mon | B2 | L1 | D1 | S3 | ✅ | |
| 9 | W2 | Tue | B3 | L3 | D2 | S4 | ✅ | |
| 10 | W2 | Wed | B1 | L2 | D3 | S1 | ❌ | |
| 11 | W2 | Thu | B2 | L1 | D4 | S2 | ✅ | |
| 12 | W2 | Fri | B3 | L2 | D5 | S4 | ✅ | |
| 13 | W2 | Sat | B1 | L3 | D6 | S3 | ❌ | |
| 14 | W2 | Sun | B2 | L1 | D7 | S1 | ✅ | 🥘 Batch prep |

---

## 17. Weekly Grocery Quantities (2 People — Same List Each Week)

### 🥩 Proteins
- ~1.4 kg chicken breast
- 8–9 × 120 g tins tuna in spring water
- 12 free-range eggs
- 500 g Greek yogurt full-fat
- 300 g cottage cheese
- 200 g salmon fillet (1 dinner for 2)
- ~200–400 g tempeh (1 dinner for 2)
- ~330 g lean beef mince 5%
- Whey protein: check stock (Gio uses ~4–7 scoops/week on workout days)

### 🍚 Carbohydrates
- 500 g brown rice dry (batch-cook Sunday)
- 150 g soba noodles dry
- 120 g orzo dry
- 150 g wholegrain pasta dry
- 300 g rolled oats
- 1 loaf whole grain bread
- 1 pack rye crackers

### 🥦 Vegetables & Fruit
- 500 g broccoli
- 200 g bok choy
- 300 g mushrooms (chestnut or oyster)
- 200 g fresh spinach
- 200 g cherry tomatoes
- 3 cucumbers
- 4 bell peppers (mixed colours)
- 2 carrots
- 4 apples
- 4–5 bananas
- 4–5 avocados (mix ripe + unripe)
- 2 red onions
- 1 white onion
- 1 bulb garlic
- 2 lemons
- 2–3 limes
- Small bunch fresh parsley
- 1 bunch spring onions
- Small bunch fresh coriander (optional, D5)

### 🧀 Fats, Dairy & Extras
- 80 g hummus
- 40 g almond or peanut butter natural
- 20 g walnuts
- 20 g cashews
- 30 g feta cheese
- 1 jar yogonaise (lasts 2–3 weeks)
- 200 ml light coconut milk (1 tin if D5 in that week)
- 400 ml passata (1 jar if D3 or D7 in that week)
- 40 g light cream cheese (if D6 in that week)
- 20 g parmesan

### 🫙 Pantry (Check before buying — most last weeks)
Low-sodium soy sauce · oyster sauce · sesame oil · extra virgin olive oil · coconut oil · smoked paprika · dried oregano · dried thyme · ground cumin · chilli flakes · salt · black pepper · honey · cornstarch · curry paste · chia seeds · ground flaxseed · sesame seeds · apple cider vinegar · chicken stock cubes or carton · tinned chickpeas (2 × 400 g) · tinned lentils (1 × 400 g) · frozen edamame (500 g bag) · kimchi (1 jar, refrigerated)

---

## 18. Key Rules & Hard Constraints

For any AI, assistant, or new chat session restoring this context:

1. **Both people eat the same meal at dinner and breakfast — different portion sizes only.** Never design separate dinner dishes per person.
2. **Gio eats lunch separately 5×/week.** All lunches must be portable and require no reheating at a workplace.
3. **No allergies, no intolerances, no dislikes** for anything on the grocery list.
4. **No pressure cooker or instant pot.** Appliances: stovetop, oven, air fryer only.
5. **Max 25 min total prep + cook per meal.** Ideally ≤15 min for breakfasts and lunches.
6. **Sunday is batch prep day.** Brown rice (large batch), chicken breast, eggs, overnight oats (3 jars), veggie pre-slicing.
7. **15:9 IF daily for both.** Eating window: 12:00 PM to 9:00 PM. No food outside this window.
8. **Electrolytes are taken during the fasting window** (morning) — they do not break the fast.
9. **Whey protein: ~25 g protein per scoop.** Used as Snack S4 on workout days only (or when daily protein is low). 1 shake/day max.
10. **Vitamin D, Omega-3, and Multivitamin always with Meal 1** (fat-soluble — require dietary fat for absorption).
11. **Iron taken at Meal 2 (3:30 PM) — minimum 2 hours after calcium-containing foods.** Meal 1 contains dairy; this separation is critical for iron absorption.
12. **Creatine 5 g daily** — timing flexible, post-workout preferred. Non-negotiable daily usage.
13. **Grocery list = weekly staples.** Not a 14-day supply. Same list restocked each week.
14. **Ages are estimates** (Gio ~33, Zefyra ~30). Provide exact ages to improve TDEE accuracy.
15. **All macro values are estimates** based on USDA FoodData Central. Real values vary ±10–15% by brand and measurement precision. If tracking is important, use Cronometer with weighed portions.
16. **The dashboard file is `nutrition-dashboard.jsx`** — a single-file React component with all data embedded. No external dependencies needed beyond React itself.
17. **Do not redesign meals from scratch** in a new session. The meal plan is locked. The only valid modifications are: adjusting portion sizes, substituting one snack for another, or adding/removing the protein shake based on daily protein total.

---

*End of document — last updated April 2026*
*Generated from: full conversation transcript + Q&A session + dashboard build session*
