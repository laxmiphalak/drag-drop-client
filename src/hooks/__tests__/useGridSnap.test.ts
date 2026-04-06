import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { useLayoutStore } from '../../store';
import { useGridSnap } from '../../hooks/useGridSnap';

describe('useGridSnap', () => {
  beforeEach(() => {
    // Reset store before each test
    useLayoutStore.setState({
      panels: [],
      selectedPanelId: null,
      dragState: { isDragging: false, panelId: null, startPos: null, offset: null },
      gridSize: 20,
      showGrid: true,
      selectedShape: 'rectangle',
    });
  });

  it('should snap value to grid', () => {
    const { result } = renderHook(() => useGridSnap());
    
    expect(result.current.snapToGrid(15)).toBe(20);
    expect(result.current.snapToGrid(25)).toBe(20);
    expect(result.current.snapToGrid(30)).toBe(40);
    expect(result.current.snapToGrid(50)).toBe(60);
  });

  it('should snap point coordinates to grid', () => {
    const { result } = renderHook(() => useGridSnap());
    
    const snapped = result.current.snapPointToGrid(15, 35);
    expect(snapped).toEqual({ x: 20, y: 40 });
  });

  it('should use current grid size from store', () => {
    const { result } = renderHook(() => useGridSnap());
    
    expect(result.current.gridSize).toBe(20);
    
    // Change grid size
    act(() => {
      useLayoutStore.setState({ gridSize: 10 });
    });
    
    expect(result.current.gridSize).toBe(10);
    expect(result.current.snapToGrid(15)).toBe(20);
  });

  it('should handle negative values', () => {
    const { result } = renderHook(() => useGridSnap());
    
    expect(result.current.snapToGrid(-15)).toBe(-20);
    expect(result.current.snapToGrid(-25)).toBe(-20);
  });

  it('should handle zero', () => {
    const { result } = renderHook(() => useGridSnap());
    
    expect(result.current.snapToGrid(0)).toBe(0);
  });
});
