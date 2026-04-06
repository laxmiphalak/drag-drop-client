import { useCallback } from 'react';
import { useLayoutStore } from '../store';
import { Panel } from '../types';

interface UseKeyboardNavigationProps {
  panel: Panel;
  isSelected: boolean;
  onToggleDragMode?: () => void;
}

export const useKeyboardNavigation = ({ 
  panel, 
  isSelected,
  onToggleDragMode 
}: UseKeyboardNavigationProps) => {
  const { updatePanelPosition, removePanel, selectPanel, gridSize } = useLayoutStore();

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isSelected) return;

    const moveDistance = e.shiftKey ? gridSize * 2 : gridSize;

    switch (e.key) {
      case 'ArrowUp':
        e.preventDefault();
        updatePanelPosition(panel.id, panel.x, panel.y - moveDistance);
        break;
      case 'ArrowDown':
        e.preventDefault();
        updatePanelPosition(panel.id, panel.x, panel.y + moveDistance);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        updatePanelPosition(panel.id, panel.x - moveDistance, panel.y);
        break;
      case 'ArrowRight':
        e.preventDefault();
        updatePanelPosition(panel.id, panel.x + moveDistance, panel.y);
        break;
      case 'Delete':
      case 'Backspace':
        e.preventDefault();
        removePanel(panel.id);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        onToggleDragMode?.();
        break;
      case 'Escape':
        e.preventDefault();
        onToggleDragMode?.();
        selectPanel(null);
        break;
    }
  }, [isSelected, gridSize, panel.id, panel.x, panel.y, updatePanelPosition, removePanel, selectPanel, onToggleDragMode]);

  return { handleKeyDown };
};
