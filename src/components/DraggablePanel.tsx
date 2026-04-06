import { useRef, useEffect, useState, useCallback, memo } from 'react';
import { useLayoutStore } from '../store';
import { Panel } from '../types';
import { useKeyboardNavigation } from '../hooks';
import './DraggablePanel.css';

interface DraggablePanelProps {
  panel: Panel;
}

// Memoized component for performance
export const DraggablePanel = memo(({ panel }: DraggablePanelProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [isKeyboardDragging, setIsKeyboardDragging] = useState(false);
  
  const {
    selectedPanelId,
    selectPanel,
    startDrag,
    removePanel,
  } = useLayoutStore();

  const isSelected = selectedPanelId === panel.id;

  // Use custom keyboard navigation hook
  const toggleDragMode = useCallback(() => {
    setIsKeyboardDragging(prev => !prev);
  }, []);

  const { handleKeyDown } = useKeyboardNavigation({
    panel,
    isSelected,
    onToggleDragMode: toggleDragMode,
  });

  // Mouse drag handlers with useCallback for performance
  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return; // Only left click
    
    e.preventDefault();
    selectPanel(panel.id);

    const rect = panelRef.current?.getBoundingClientRect();
    if (!rect) return;

    const offset = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    startDrag(panel.id, { x: e.clientX, y: e.clientY }, offset);
  }, [panel.id, selectPanel, startDrag]);

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    selectPanel(panel.id);
  }, [panel.id, selectPanel]);

  const handleRemoveClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    removePanel(panel.id);
  }, [panel.id, removePanel]);

  // Focus on selection
  useEffect(() => {
    if (isSelected && panelRef.current) {
      panelRef.current.focus();
    }
  }, [isSelected]);

  // Get shape-specific clip path (memoized)
  const clipPath = useCallback(() => {
    switch (panel.shape) {
      case 'circle':
        return 'circle(50% at 50% 50%)';
      case 'diamond':
        return 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)';
      case 'hexagon':
        return 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)';
      case 'rectangle':
      default:
        return 'none';
    }
  }, [panel.shape]);

  const shapeIcon = {
    rectangle: '▭',
    circle: '●',
    diamond: '◆',
    hexagon: '⬡',
  }[panel.shape];

  return (
    <div
      ref={panelRef}
      className={`draggable-panel shape-${panel.shape} ${isSelected ? 'selected' : ''} ${isKeyboardDragging ? 'keyboard-dragging' : ''}`}
      style={{
        left: `${panel.x}px`,
        top: `${panel.y}px`,
        width: `${panel.width}px`,
        height: `${panel.height}px`,
        backgroundColor: panel.color,
        clipPath: clipPath(),
      }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`${panel.label}, ${panel.shape} shape, position x: ${panel.x}, y: ${panel.y}. Press arrow keys to move, Delete to remove, Enter to toggle drag mode`}
      aria-grabbed={isKeyboardDragging}
      aria-describedby={`panel-instructions-${panel.id}`}
    >
      <div className="panel-inner">
        <div className="panel-header">
          <span className="panel-label">
            {shapeIcon} {panel.label}
          </span>
          <button
            className="panel-remove"
            onClick={handleRemoveClick}
            aria-label={`Remove ${panel.label}`}
          >
            ×
          </button>
        </div>
        <div className="panel-content">
          <div className="panel-position">
            x: {panel.x}, y: {panel.y}
          </div>
        </div>
      </div>
      <div id={`panel-instructions-${panel.id}`} className="sr-only">
        Use arrow keys to move. Hold Shift for faster movement. Press Delete to remove. Press Enter to toggle drag mode.
      </div>
    </div>
  );
}, (prevProps, nextProps) => {
  // Custom comparison function for React.memo
  return (
    prevProps.panel.id === nextProps.panel.id &&
    prevProps.panel.x === nextProps.panel.x &&
    prevProps.panel.y === nextProps.panel.y &&
    prevProps.panel.shape === nextProps.panel.shape &&
    prevProps.panel.color === nextProps.panel.color &&
    prevProps.panel.label === nextProps.panel.label
  );
});
