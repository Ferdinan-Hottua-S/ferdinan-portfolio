import { useCallback, useEffect, useRef, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';

/**
 * State that survives reloads via localStorage.
 *
 * - Reads lazily on first render and falls back safely when storage is
 *   unavailable, blocked, or contains invalid/legacy data.
 * - Writes are guarded so quota errors never break the UI.
 */
export function usePersistentState<T>(
  key: string,
  fallback: () => T,
  validate?: (value: unknown) => value is T,
): [T, Dispatch<SetStateAction<T>>, () => void] {
  const fallbackRef = useRef(fallback);
  fallbackRef.current = fallback;
  const validateRef = useRef(validate);
  validateRef.current = validate;

  const [state, setState] = useState<T>(() => {
    if (typeof window === 'undefined') return fallbackRef.current();

    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return fallbackRef.current();
      const parsed: unknown = JSON.parse(raw);
      if (validateRef.current && !validateRef.current(parsed)) {
        return fallbackRef.current();
      }
      return parsed as T;
    } catch {
      return fallbackRef.current();
    }
  });

  const hasMounted = useRef(false);
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Storage is full or disabled — keep the in-memory state only.
    }
  }, [key, state]);

  const reset = useCallback(() => {
    setState(fallbackRef.current());
  }, []);

  return [state, setState, reset];
}
