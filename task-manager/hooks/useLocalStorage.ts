'use client';

import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(initialValue);

  // Read from localStorage on mount
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        const parsed = JSON.parse(item);
        Promise.resolve().then(() => {
          setState(parsed);
        });
      }
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
    }
  }, [key]);

  // Save to localStorage
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    setState((current) => {
      const nextValue = value instanceof Function ? value(current) : value;
      try {
        window.localStorage.setItem(key, JSON.stringify(nextValue));
      } catch (error) {
        console.warn(`Error setting localStorage key "${key}":`, error);
      }
      return nextValue;
    });
  }, [key]);

  return [state, setValue] as const;
}
