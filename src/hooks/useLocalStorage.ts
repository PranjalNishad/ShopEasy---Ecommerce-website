import { useCallback, useEffect, useState } from "react";

/**
 * State synced to localStorage. SSR-safe (guards `window`) and tolerant of
 * malformed stored JSON. Mirrors the `useState` API.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const readValue = useCallback((): T => {
    if (typeof window === "undefined") return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const [storedValue, setStoredValue] = useState<T>(readValue);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      /* storage unavailable (private mode / quota) — fail silently */
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue] as const;
}
