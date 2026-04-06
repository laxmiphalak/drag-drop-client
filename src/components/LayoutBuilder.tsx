import { useEffect, useRef, useMemo, useCallback } from 'react';
import { useLayoutStore } from '../store';
import { DraggablePanel } from './DraggablePanel';
import { ShapeType } from '../types';
import { usePerformanceMonitor, useAutoSave } from '../hooks';
import './LayoutBuilder.css';

export const LayoutBuilder = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  
  const {
    panels,
    dragState,
    showGrid,
    gridSize,
    selectedShape,
    updateDrag,
    endDrag,
    selectPanel,
    addPanel,
    toggleGrid,
    clearAllPanels,
    setSelectedShape,
  } = useLayoutStore();

  // Performance monitoring (enable in development)
  usePerformanceMonitor(import.meta.env.DEV);

  // Auto-save functionality
  useAutoSave();

  // Memoized handlers for performance
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!dragState.isDragging) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    updateDrag({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, [dragState.isDragging, updateDrag]);

  const handleMouseUp = useCallback(() => {
    if (dragState.isDragging) {
      endDrag();
    }
  }, [dragState.isDragging, endDrag]);

  const handleCanvasClick = useCallback(() => {
    selectPanel(null);
  }, [selectPanel]);

  const handleAddPanel = useCallback(() => {
    addPanel();
  }, [addPanel]);

  const handleClearAll = useCallback(() => {
    clearAllPanels();
  }, [clearAllPanels]);

  const handleToggleGrid = useCallback(() => {
    toggleGrid();
  }, [toggleGrid]);

  // Handle mouse move for dragging
  useEffect(() => {
    if (dragState.isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragState.isDragging, handleMouseMove, handleMouseUp]);

  // Generate grid background (memoized for performance)
  const gridStyle = useMemo(() => {
    if (!showGrid) return {};
    
    return {
      backgroundSize: `${gridSize}px ${gridSize}px`,
      backgroundImage: `
        linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
      `,
    };
  }, [showGrid, gridSize]);

  // Memoized shape options
  const shapes: { value: ShapeType; icon: string; label: string }[] = useMemo(() => [
    { value: 'rectangle', icon: '▭', label: 'Rectangle' },
    { value: 'circle', icon: '●', label: 'Circle' },
    { value: 'diamond', icon: '◆', label: 'Diamond' },
    { value: 'hexagon', icon: '⬡', label: 'Hexagon' },
  ], []);

  // Memoized panel count text
  const panelCountText = useMemo(() => {
    return `${panels.length} panel${panels.length !== 1 ? 's' : ''}`;
  }, [panels.length]);

  return (
    <div className="layout-builder">
      <div className="toolbar" role="toolbar" aria-label="Layout builder toolbar">
        <div className="toolbar-section">
          <div className="shape-selector">
            {shapes.map((shape) => (
              <button
                key={shape.value}
                onClick={() => setSelectedShape(shape.value)}
                className={`shape-button ${selectedShape === shape.value ? 'active' : ''}`}
                title={shape.label}
                aria-label={`Select ${shape.label} shape`}
                aria-pressed={selectedShape === shape.value}
              >
                {shape.icon}
              </button>
            ))}
          </div>
          <button
            onClick={handleAddPanel}
            className="toolbar-button primary"
            aria-label={`Add a new ${selectedShape} panel to the canvas`}
          >
            + Add Panel
          </button>
          <button
            onClick={handleClearAll}
            className="toolbar-button"
            disabled={panels.length === 0}
            aria-label="Clear all panels from the canvas"
          >
            Clear All
          </button>
        </div>
        
        <div className="toolbar-section">
          <label className="toolbar-checkbox">
            <input
              type="checkbox"
              checked={showGrid}
              onChange={handleToggleGrid}
              aria-label="Toggle grid visibility"
            />
            <span>Show Grid</span>
          </label>
          <span className="toolbar-info" aria-live="polite">
            {panelCountText}
          </span>
        </div>
      </div>

      <div
        ref={canvasRef}
        className="canvas"
        style={gridStyle}
        onClick={handleCanvasClick}
        role="application"
        aria-label="Drag and drop canvas. Click to deselect panels."
      >
        {panels.map((panel) => (
          <DraggablePanel key={panel.id} panel={panel} />
        ))}
        
        {panels.length === 0 && (
          <div className="empty-state">
            <h2>No Panels Yet</h2>
            <p>Click "Add Panel" to get started</p>
            <div className="keyboard-hints">
              <h3>Keyboard Shortcuts:</h3>
              <ul>
                <li><kbd>Tab</kbd> - Navigate between panels</li>
                <li><kbd>Arrow Keys</kbd> - Move selected panel</li>
                <li><kbd>Shift</kbd> + <kbd>Arrows</kbd> - Move faster</li>
                <li><kbd>Delete</kbd> - Remove selected panel</li>
                <li><kbd>Enter</kbd> - Toggle drag mode</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
