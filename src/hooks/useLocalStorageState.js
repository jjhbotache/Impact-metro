import { useEffect, useState } from 'react';

export function useLocalStorageState(
  key,
  fallbackValue,
  { serialize = JSON.stringify, deserialize = JSON.parse, sanitize } = {}
) {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') {
      return fallbackValue;
    }

    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return fallbackValue;
    }

    try {
      const parsed = deserialize(raw);
      return sanitize ? sanitize(parsed) : parsed;
    } catch (error) {
      console.warn(`Could not parse Local Storage key: ${key}`, error);
      return fallbackValue;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      window.localStorage.setItem(key, serialize(value));
    } catch (error) {
      console.warn(`Could not write Local Storage key: ${key}`, error);
    }
  }, [key, serialize, value]);

  return [value, setValue];
}
