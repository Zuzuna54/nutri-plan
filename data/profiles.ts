import type { PersonKey, Profile } from "@/lib/types";

export const PROFILES: Record<PersonKey, Profile> = {
	gio: {
		key: "gio",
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
		workouts: "5×/week · off Tue + Fri",
		workoutWdays: ["Mon", "Wed", "Thu", "Sat", "Sun"],
		accent: "#3B82F6",
		accentDim: "rgba(59,130,246,0.15)",
	},
	zefyra: {
		key: "zefyra",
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
		workouts: "4×/week · off Mon, Tue, Fri",
		workoutWdays: ["Wed", "Thu", "Sat", "Sun"],
		accent: "#EC4899",
		accentDim: "rgba(236,72,153,0.15)",
	},
};

export const PERSON_KEYS: PersonKey[] = ["gio", "zefyra"];
