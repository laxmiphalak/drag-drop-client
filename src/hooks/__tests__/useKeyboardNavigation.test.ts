import { renderHook } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useLayoutStore } from '../../store';
import { useKeyboardNavigation } from '../../hooks/useKeyboardNavigation';
import { Panel } from '../../types';

describe('useKeyboardNavigation', () => {
  const mockPanel: Panel = {
    id: 'test-panel-1',
    x: 100,
    y: 100,
    width: 200,
    height: 150,
    color: '#3b82f6',
    label: 'Test Panel',
    shape: 'rectangle',
  };

  beforeEach(() => {
    useLayoutStore.setState({
      panels: [mockPanel],
      selectedPanelId: 'test-panel-1',
      gridSize: 20,
      showGrid: true,
      selectedShape: 'rectangle',
      dragState: { isDragging: false, panelId: null, startPos: null, offset: null },
    });
  });

  it('should move panel up with ArrowUp', () => {
    const { result } = renderHook(() =>
      useKeyboardNavigation({ panel: mockPanel, isSelected: true })
    );

    const event = {
      key: 'ArrowUp',
      shiftKey: false,
      preventDefault: vi.fn(),
    } as unknown as React.KeyboardEvent<HTMLDivElement>;

    result.current.handleKeyDown(event);

    expect(event.preventDefault).toHaveBeenCalled();
    const updatedPanel = useLayoutStore.getState().panels[0];
    expect(updatedPanel.y).toBe(80); // 100 - 20
  });

  it('should move panel down with ArrowDown', () => {
    const { result } = renderHook(() =>
      useKeyboardNavigation({ panel: mockPanel, isSelected: true })
    );

    const event = {
      key: 'ArrowDown',
      shiftKey: false,
      preventDefault: vi.fn(),
    } as unknown as React.KeyboardEvent<HTMLDivElement>;

    result.current.handleKeyDown(event);

    expect(event.preventDefault).toHaveBeenCalled();
    const updatedPanel = useLayoutStore.getState().panels[0];
    expect(updatedPanel.y).toBe(120); // 100 + 20
  });

  it('should move faster with Shift key', () => {
    const { result } = renderHook(() =>
      useKeyboardNavigation({ panel: mockPanel, isSelected: true })
    );

    const event = {
      key: 'ArrowRight',
      shiftKey: true,
      preventDefault: vi.fn(),
    } as unknown as React.KeyboardEvent<HTMLDivElement>;

    result.current.handleKeyDown(event);

    const updatedPanel = useLayoutStore.getState().panels[0];
    expect(updatedPanel.x).toBe(140); // 100 + (20 * 2)
  });

  it('should remove panel on Delete key', () => {
    const { result } = renderHook(() =>
      useKeyboardNavigation({ panel: mockPanel, isSelected: true })
    );

    const event = {
      key: 'Delete',
      shiftKey: false,
      preventDefault: vi.fn(),
    } as unknown as React.KeyboardEvent<HTMLDivElement>;

    result.current.handleKeyDown(event);

    expect(useLayoutStore.getState().panels).toHaveLength(0);
  });

  it('should not move panel when not selected', () => {
    const { result } = renderHook(() =>
      useKeyboardNavigation({ panel: mockPanel, isSelected: false })
    );

    const event = {
      key: 'ArrowUp',
      shiftKey: false,
      preventDefault: vi.fn(),
    } as unknown as React.KeyboardEvent<HTMLDivElement>;

    result.current.handleKeyDown(event);

    expect(event.preventDefault).not.toHaveBeenCalled();
    const updatedPanel = useLayoutStore.getState().panels[0];
    expect(updatedPanel.y).toBe(100); // Unchanged
  });

  it('should call onToggleDragMode on Enter key', () => {
    const onToggleDragMode = vi.fn();
    const { result } = renderHook(() =>
      useKeyboardNavigation({ panel: mockPanel, isSelected: true, onToggleDragMode })
    );

    const event = {
      key: 'Enter',
      shiftKey: false,
      preventDefault: vi.fn(),
    } as unknown as React.KeyboardEvent<HTMLDivElement>;

    result.current.handleKeyDown(event);

    expect(onToggleDragMode).toHaveBeenCalled();
  });
});
