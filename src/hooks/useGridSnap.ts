import { useCallback } from 'react';
import { useLayoutStore } from '../store';

export const useGridSnap = () => {
  const { gridSize } = useLayoutStore();

  const snapToGrid = useCallback((value: number): number => {
    return Math.round(value / gridSize) * gridSize;
  }, [gridSize]);

  const snapPointToGrid = useCallback((x: number, y: number): { x: number; y: number } => {
    return {
      x: snapToGrid(x),
      y: snapToGrid(y),
    };
  }, [snapToGrid]);

  return { snapToGrid, snapPointToGrid, gridSize };
};
