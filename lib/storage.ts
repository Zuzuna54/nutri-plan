const NS = "np:";

export function getStored<T>(key: string, fallback: T): T {
	if (typeof window === "undefined") return fallback;
	try {
		const raw = window.localStorage.getItem(NS + key);
		if (raw === null) return fallback;
		return JSON.parse(raw) as T;
	} catch {
		return fallback;
	}
}

export function setStored<T>(key: string, value: T): void {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(NS + key, JSON.stringify(value));
	} catch {
		/* quota / private mode — silently ignore */
	}
}

export function removeStored(key: string): void {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(NS + key);
	} catch {
		/* ignore */
	}
}
