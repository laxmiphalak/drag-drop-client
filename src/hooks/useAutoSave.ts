import { useEffect, useRef } from 'react';
import { useLayoutStore } from '../store';

const AUTOSAVE_DELAY = 2000; // 2 seconds
const STORAGE_KEY = 'drag-drop-layout';

export const useAutoSave = () => {
  const { panels } = useLayoutStore();
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Debounce save
    timeoutRef.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(panels));
        console.log('Layout auto-saved');
      } catch (error) {
        console.error('Failed to auto-save:', error);
      }
    }, AUTOSAVE_DELAY);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [panels]);

  const loadSavedLayout = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error('Failed to load saved layout:', error);
    }
    return null;
  };

  const clearSavedLayout = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear saved layout:', error);
    }
  };

  return { loadSavedLayout, clearSavedLayout };
};
