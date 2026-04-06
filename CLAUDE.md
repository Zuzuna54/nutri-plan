# Nutri-Plan — Technical Guide

Frontend-only nutrition dashboard for a 14:10 intermittent-fasting protocol, two
users (Gio · fat-loss, Zefyra · recomp), 14-day rotating meal cycle, deployed on
Vercel.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (via `@tailwindcss/postcss`) |
| UI primitives | Radix UI (`@radix-ui/react-accordion`, `-checkbox`, `-slot`) wrapped as shadcn-style components under `components/ui/` |
| Icons | `lucide-react` |
| Utilities | `clsx`, `tailwind-merge`, `class-variance-authority` |
| Package manager | pnpm |
| Persistence | `localStorage` only (no backend, no DB) |
| Deployment | Vercel (static prerender) |

## Folder structure

```
nutri-plan/
├── app/                         # Next.js App Router
│   ├── layout.tsx               # Root: IBM Plex Sans, dark theme, viewport
│   ├── page.tsx                 # Redirects → /dashboard
│   ├── dashboard/page.tsx       # Main plan view (client component)
│   ├── prep/page.tsx            # Meal-prep schedule + auto-derived batch tasks
│   ├── shopping/page.tsx        # Aggregated weekly grocery checklist
│   └── globals.css              # Tailwind import + CSS custom properties (theme tokens)
│
├── components/
│   ├── ui/                      # Radix-based primitives (accordion, checkbox, card)
│   ├── dashboard/
│   │   ├── Header.tsx           # Sticky top bar + PersonToggle + shopping link
│   │   ├── PersonToggle.tsx     # Gio / Zefyra segmented control
│   │   ├── ProfileStrip.tsx     # Target kcal + macros + goal
│   │   ├── DayNavigator.tsx     # 14-day horizontal selector with workout/batch dots
│   │   ├── DailyTimeline.tsx    # Vertical hour-by-hour agenda (replaces old FastingTimeline)
│   │   ├── MacroBar.tsx         # Single macro progress bar
│   │   ├── DailyMacroSummary.tsx# Calorie bar + 3 MacroBars
│   │   ├── MealCard.tsx         # Collapsible meal with ingredients/recipe/start-cook time
│   │   ├── MealList.tsx         # Maps 4 daily slots → MealCards
│   │   ├── SupplementsAccordion.tsx
│   │   └── BottomNav.tsx        # Mobile bottom tabs: Plan · Prep · Shopping
│   └── shopping/                # (reserved for future shopping-specific UI)
│
├── data/                        # Static application data — single source of truth
│   ├── profiles.ts              # PROFILES (Gio, Zefyra: targets, macros, accent colors)
│   ├── meals.ts                 # 17 meals × 2 people with StructuredIngredient[]
│   ├── schedule.ts              # 14-day rotation (which meal on which day)
│   ├── supplements.ts           # Supplement stack with clock hours for timeline placement
│   └── groceries.ts             # Canonical grocery catalog (each id referenced by meals)
│
├── lib/                         # Pure helpers, no React
│   ├── types.ts                 # All domain types
│   ├── calc.ts                  # buildMealMap, sumDailyMacros, calPct
│   ├── format.ts                # formatIngredient, formatQty, formatAggregatedQty
│   ├── groceries.ts             # aggregateWeeklyGroceries, groupAggregatedByCategory
│   ├── cooking.ts               # startCookingAt (back-calculated clock time)
│   ├── prep.ts                  # deriveBatchTasks, getDayCookSlots, estimateWeeklyCookMinutes
│   ├── protocol.ts              # PROTOCOL (14:10 eat window), MEAL_EVENTS, formatHour
│   ├── storage.ts               # SSR-safe localStorage wrapper (np: namespace)
│   └── utils.ts                 # cn() — tailwind class merger
│
├── hooks/
│   └── usePersistedState.ts     # useState ↔ localStorage, SSR-safe hydration
│
└── reference/                   # Original v1 JSX + master brief (read-only, gitignored from build)
```

## Data model

```
Profile                       Schedule (14 days)          Supplement
  ↓                             ↓                           ↓
  └──────── PersonKey ──────────┴───────┐                  hour
                                         ↓                   ↓
                                      MealMap            DailyTimeline
                                     (b/l/d/s)                ↑
                                         ↓                    │
                                       Meal  ──── ingredients ┤
                                         │       (StructuredIngredient[])
                                         │                 │
                                         │                 ↓
                                         │              groceryId
                                         │                 │
                                         ↓                 ↓
                                     seasoning          GroceryItem
                                      recipe           (canonical catalog)
                                      macros                │
                                                            ↓
                                                aggregateWeeklyGroceries
                                                            ↓
                                                    AggregatedGrocery
                                                   (auto-synced shopping list)
```

### Key invariants

1. **`StructuredIngredient.groceryId` must reference a real `GroceryItem.id`.**
   Unknown IDs are silently dropped from aggregation (with a `console.warn`).
2. **Unit consistency.** An ingredient's `unit` must match its grocery catalog unit for
   aggregation. Mismatches increment `mealCount` but not `total`.
3. **`skipGrocery: true`** excludes an ingredient from the weekly aggregation
   (used for "pre-cooked" items that come from batch prep, or for water/ice).
4. **Macros are authored per meal, per person** — they are NOT derived from
   ingredients. Changing an ingredient doesn't recompute kcal. (This is intentional;
   real macro computation would need a nutrition DB.)
5. **`PROTOCOL.eatStart / eatEnd`** drive the entire fasting window visualization.
   Meal times live in `MEAL_EVENTS`; changing them updates the timeline,
   MealCard labels, start-cooking back-calculation, and supplement placement.
6. **`localStorage` keys** are all prefixed `np:` — see `lib/storage.ts`.
   Current keys: `np:person`, `np:day`, `np:expanded`, `np:grocery`, `np:batch-done`.

## How to add a new meal

1. **Pick a code.** Follow the naming: `B1..B99` breakfast, `L1..L99` lunch,
   `D1..D99` dinner, `S1..S99` snack.
2. **Add to `data/meals.ts`** — pick the right exported record (`BREAKFASTS`,
   `LUNCHES`, `DINNERS`, `SNACKS`) and add an entry using the `i()` helper:

   ```ts
   B4: {
     code: "B4",
     name: "Protein Pancakes",
     emoji: "🥞",
     prepTime: 5,
     cookTime: 8,
     tags: ["High-protein", "Weekend"],
     ingredients: {
       gio: [
         i("c-oats", 60, "g", "rolled oats"),
         i("p-eggs", 3, "piece", "free-range eggs"),
         i("v-banana", 1, "piece", "banana", "mashed"),
         i("p-whey", 1, "scoop", "whey protein"),
       ],
       zefyra: [
         i("c-oats", 40, "g", "rolled oats"),
         i("p-eggs", 2, "piece", "free-range eggs"),
         i("v-banana", 0.5, "piece", "banana", "mashed"),
         i("p-whey", 0.5, "scoop", "whey protein"),
       ],
     },
     recipe: ["Blend everything smooth.", "Cook on non-stick pan 2 min per side."],
     macros: {
       gio: { cal: 520, P: 44, C: 55, F: 12 },
       zefyra: { cal: 320, P: 28, C: 34, F: 8 },
     },
   },
   ```

3. **Every `groceryId` must already exist** in `data/groceries.ts`. If you need
   a new ingredient (say "blueberries"), first add it there:

   ```ts
   { id: "v-blueberries", name: "Blueberries", unit: "g" }
   ```

4. **Seasoning and "to taste" items** that don't map to groceries go in
   `seasoning: ["Cinnamon, vanilla extract"]`.
5. **Prep-ahead tasks** (Sunday batch) go in
   `prepAhead: ["Pre-mash 4 bananas for the week"]` — these auto-surface in
   `/prep` with meal-code backlinks.
6. **Slot into schedule** (`data/schedule.ts`) by changing a day's `b/l/d/s`
   code. The dashboard, prep and shopping pages update automatically.
7. **Run `pnpm dev`** and verify:
   - Meal appears on the day it's scheduled
   - Ingredients render with the correct format ("60g rolled oats")
   - Shopping list quantities for oats/eggs/banana/whey increased by the new amount
   - `/prep` shows start-cooking time back-calculated from the meal clock

## How to update groceries

`data/groceries.ts` is the **single source of truth** for the catalog.
The shopping list quantities are computed in `lib/groceries.ts` by scanning the
whole 14-day schedule and summing every referenced ingredient per `groceryId`.
You never hand-edit quantities — edit the meal, and the list updates.

If you add a grocery item, give it a stable `id` (kebab-case prefix by category:
`p-` protein, `c-` carbs, `v-` produce, `f-` fats/dairy, `pt-` pantry). The id is
persisted in `localStorage` as part of the checklist state, so renaming an id
clears that item's checked state for existing users.

## Design tokens

All theme colors live as CSS custom properties in `app/globals.css` via
`@theme { ... }` (Tailwind v4 syntax).

```
--color-background: #080b12      near-black page bg
--color-surface:    #0f1117      card bg
--color-surface-2:  #141823      nested/secondary bg
--color-surface-3:  #1f2937      rail/progress track bg
--color-border:     #1f2937      default border
--color-foreground: #f9fafb      primary text
--color-muted:      #9ca3af      label text
--color-muted-2:    #6b7280      de-emphasized text
--color-protein:    #a78bfa      macro violet
--color-carbs:      #fbbf24      macro amber
--color-fat:        #f87171      macro red
--color-success:    #34d399      workout dot
--color-warning:    #fbbf24      batch-prep dot
```

### Per-person accent system

Each profile has an `accent` hex. The dashboard, prep, and shopping pages each
set `--accent` as an inline style on their root `<div>`:

```tsx
<div style={{ "--accent": profile.accent } as React.CSSProperties}>
```

Child components use it via Tailwind arbitrary values:
`bg-[var(--accent)]`, `text-[var(--accent)]`, `border-[var(--accent)]`,
`color-mix(in oklab, var(--accent) 12%, transparent)`.

Switching `person` flips the accent everywhere with no prop plumbing.

## Component responsibilities

| Component | Owns | Reads from |
|---|---|---|
| `Header` | Sticky top bar, person toggle, shopping link | `PROFILES` |
| `ProfileStrip` | Target kcal + daily macros block | current `Profile` |
| `DayNavigator` | 14-day scroller, workout/batch indicators | `SCHEDULE` |
| `DailyTimeline` | Vertical 6–22h agenda with meals/cook/supps | `PROTOCOL`, `MEAL_EVENTS`, `SUPPLEMENTS`, current `MealMap` |
| `DailyMacroSummary` | Cal progress + 3 macro bars | computed `totals` + `Profile` |
| `MealCard` | One collapsible meal incl. start-cook time | a `Meal` + `PersonKey` |
| `MealList` | Renders the 4 daily MealCards | `MealMap` |
| `SupplementsAccordion` | Collapsible supplement list | `SUPPLEMENTS` |
| `BottomNav` | Mobile-only tab bar | pathname |
| `/dashboard/page` | State: person/day/expanded; composes the above | hooks + data |
| `/prep/page` | State: batch-done; renders prep timeline | `lib/prep` + `SCHEDULE` |
| `/shopping/page` | State: grocery-checked; renders aggregated list | `lib/groceries` |

## Deployment

### Local

```bash
pnpm install
pnpm dev          # http://localhost:3000 (falls back to :3001 if in use)
```

### Build + lint

```bash
pnpm build        # must succeed with zero type errors
pnpm lint         # must pass (reference/ is excluded)
```

### Deploy to Vercel

```bash
pnpm dlx vercel          # first time: link project
pnpm dlx vercel --prod   # push to production
```

No env vars, no secrets, no backend. All data is static and bundled into the
prerendered pages. Everything runs client-side in the browser.

### Mobile viewport check

The app is mobile-first and specifically tuned for iPhone Pro Max
(430×932). When adding features, verify in Chrome DevTools:

1. Toggle device toolbar → set 430×932
2. Walk through `/dashboard`, `/prep`, `/shopping`
3. Horizontal scroll must be 0 — `document.documentElement.scrollWidth` must
   be ≤ `window.innerWidth`
4. `BottomNav` must be visible (sm:hidden removes it on ≥ 640px)

### Data parity verification

When refactoring data (e.g. restructuring ingredients), confirm totals haven't
silently changed:

- Day 1 / Gio default should show **2580 kcal, 170P / 258C / 95F**
- Day 7 / Zefyra should show **1570 kcal, 83P / 163C / 53F**

These sums come straight from `macros` fields — if you didn't change those,
parity holds.

## Common pitfalls

- **Radix `Accordion` with `type="single"`** requires `value=""` (empty string),
  not `undefined`, to represent "nothing open". Our `usePersistedState<string>`
  defaults to `""`.
- **Tailwind v4 `@theme`** sets design tokens at CSS-variable level; don't try
  to configure them in `tailwind.config.ts` — v4 is JS-config-optional.
- **Server components** cannot call `usePersistedState`. All three pages
  (`/dashboard`, `/prep`, `/shopping`) are `"use client"`. Keep it that way
  unless you're building a purely static section.
- **Next 16 + React 19** dev server emits harmless "Execution context was
  destroyed" errors when the page reloads mid-eval — ignore in tests.
- **Worktree isolation** for parallel agents: every writing subagent MUST set
  `isolation: "worktree"` (see `~/.claude/skills/meta-orchestration/`).
