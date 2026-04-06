import { useCallback, useRef, useEffect } from 'react';
import { useLayoutStore } from '../store';
import { Position } from '../types';

export const useDragAndDrop = (panelId: string) => {
  const animationFrameId = useRef<number | null>(null);
  const { dragState, startDrag, endDrag, updatePanelPosition, snapToGrid } = useLayoutStore();

  // Use RAF for smooth drag updates
  const scheduledUpdatePosition = useRef<Position | null>(null);

  const performUpdate = useCallback(() => {
    if (scheduledUpdatePosition.current && dragState.isDragging && dragState.offset) {
      const { x, y } = scheduledUpdatePosition.current;
      const newX = x - dragState.offset.x;
      const newY = y - dragState.offset.y;
      
      // Snap to grid
      const snappedX = snapToGrid(newX);
      const snappedY = snapToGrid(newY);
      
      updatePanelPosition(panelId, snappedX, snappedY);
      scheduledUpdatePosition.current = null;
    }
    animationFrameId.current = null;
  }, [dragState.isDragging, dragState.offset, panelId, snapToGrid, updatePanelPosition]);

  const handleDragUpdate = useCallback((currentPos: Position) => {
    scheduledUpdatePosition.current = currentPos;
    
    if (animationFrameId.current === null) {
      animationFrameId.current = requestAnimationFrame(performUpdate);
    }
  }, [performUpdate]);

  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>, rect: DOMRect) => {
    if (e.button !== 0) return;
    
    e.preventDefault();
    
    const offset = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    startDrag(panelId, { x: e.clientX, y: e.clientY }, offset);
  }, [panelId, startDrag]);

  const handleMouseMove = useCallback((e: MouseEvent, canvasRect: DOMRect) => {
    if (!dragState.isDragging || dragState.panelId !== panelId) return;

    handleDragUpdate({
      x: e.clientX - canvasRect.left,
      y: e.clientY - canvasRect.top,
    });
  }, [dragState.isDragging, dragState.panelId, panelId, handleDragUpdate]);

  const handleMouseUp = useCallback(() => {
    if (dragState.isDragging && dragState.panelId === panelId) {
      endDrag();
    }
  }, [dragState.isDragging, dragState.panelId, panelId, endDrag]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationFrameId.current !== null) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return {
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    isDragging: dragState.isDragging && dragState.panelId === panelId,
  };
};
