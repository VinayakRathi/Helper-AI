/**
 * useLocalStorage — React hook for persistent localStorage state.
 * Import as: import useLocalStorage from '@/hooks/useLocalStorage';
 *
 * Usage:
 *   const [theme, setTheme] = useLocalStorage('worknear_theme', 'light');
 */
import { useState } from 'react';

export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`useLocalStorage [${key}]:`, error);
    }
  };

  const removeValue = () => {
    try {
      setStoredValue(initialValue);
      window.localStorage.removeItem(key);
    } catch {}
  };

  return [storedValue, setValue, removeValue];
}
