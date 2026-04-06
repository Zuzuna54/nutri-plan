"use client";

import { useEffect, useRef, useState } from "react";
import { getStored, setStored } from "@/lib/storage";

/**
 * useState that hydrates from localStorage on mount and writes back on change.
 * Starts with `initial` to avoid SSR hydration mismatch; swaps to stored value after mount.
 */
export function usePersistedState<T>(
	key: string,
	initial: T,
): [T, (v: T | ((prev: T) => T)) => void] {
	const [value, setValue] = useState<T>(initial);
	const hydrated = useRef(false);

	useEffect(() => {
		const stored = getStored<T>(key, initial);
		setValue(stored);
		hydrated.current = true;
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [key]);

	useEffect(() => {
		if (!hydrated.current) return;
		setStored<T>(key, value);
	}, [key, value]);

	return [value, setValue];
}
