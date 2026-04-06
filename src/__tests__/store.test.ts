import { describe, it, expect, beforeEach } from 'vitest';
import { useLayoutStore } from '../store';

describe('Layout Store', () => {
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

  describe('Panel Management', () => {
    it('should add a new panel', () => {
      const { addPanel } = useLayoutStore.getState();
      
      addPanel();
      
      const { panels } = useLayoutStore.getState();
      expect(panels).toHaveLength(1);
      expect(panels[0]).toMatchObject({
        width: 200,
        height: 150,
        shape: 'rectangle',
      });
    });

    it('should add panel with specified shape', () => {
      const { addPanel } = useLayoutStore.getState();
      
      addPanel('circle');
      
      const { panels } = useLayoutStore.getState();
      expect(panels[0].shape).toBe('circle');
    });

    it('should remove a panel', () => {
      const { addPanel, removePanel } = useLayoutStore.getState();
      
      addPanel();
      const panelId = useLayoutStore.getState().panels[0].id;
      
      removePanel(panelId);
      
      expect(useLayoutStore.getState().panels).toHaveLength(0);
    });

    it('should update panel position', () => {
      const { addPanel, updatePanelPosition } = useLayoutStore.getState();
      
      addPanel();
      const panelId = useLayoutStore.getState().panels[0].id;
      
      updatePanelPosition(panelId, 150, 250);
      
      const panel = useLayoutStore.getState().panels[0];
      expect(panel.x).toBe(160); // Snapped to grid (20)
      expect(panel.y).toBe(260); // Snapped to grid (20)
    });

    it('should clear all panels', () => {
      const { addPanel, clearAllPanels } = useLayoutStore.getState();
      
      addPanel();
      addPanel();
      addPanel();
      
      expect(useLayoutStore.getState().panels).toHaveLength(3);
      
      clearAllPanels();
      
      expect(useLayoutStore.getState().panels).toHaveLength(0);
    });
  });

  describe('Selection', () => {
    it('should select a panel', () => {
      const { addPanel, selectPanel } = useLayoutStore.getState();
      
      addPanel();
      const panelId = useLayoutStore.getState().panels[0].id;
      
      selectPanel(panelId);
      
      expect(useLayoutStore.getState().selectedPanelId).toBe(panelId);
    });

    it('should deselect panel', () => {
      const { addPanel, selectPanel } = useLayoutStore.getState();
      
      addPanel();
      const panelId = useLayoutStore.getState().panels[0].id;
      selectPanel(panelId);
      
      selectPanel(null);
      
      expect(useLayoutStore.getState().selectedPanelId).toBeNull();
    });
  });

  describe('Drag State', () => {
    it('should start dragging', () => {
      const { addPanel, startDrag } = useLayoutStore.getState();
      
      addPanel();
      const panelId = useLayoutStore.getState().panels[0].id;
      
      startDrag(panelId, { x: 100, y: 100 }, { x: 10, y: 10 });
      
      const { dragState } = useLayoutStore.getState();
      expect(dragState.isDragging).toBe(true);
      expect(dragState.panelId).toBe(panelId);
    });

    it('should end dragging', () => {
      const { addPanel, startDrag, endDrag } = useLayoutStore.getState();
      
      addPanel();
      const panelId = useLayoutStore.getState().panels[0].id;
      
      startDrag(panelId, { x: 100, y: 100 }, { x: 10, y: 10 });
      endDrag();
      
      const { dragState } = useLayoutStore.getState();
      expect(dragState.isDragging).toBe(false);
      expect(dragState.panelId).toBeNull();
    });
  });

  describe('Grid', () => {
    it('should toggle grid visibility', () => {
      const { toggleGrid } = useLayoutStore.getState();
      
      expect(useLayoutStore.getState().showGrid).toBe(true);
      
      toggleGrid();
      expect(useLayoutStore.getState().showGrid).toBe(false);
      
      toggleGrid();
      expect(useLayoutStore.getState().showGrid).toBe(true);
    });

    it('should snap values to grid', () => {
      const { snapToGrid } = useLayoutStore.getState();
      
      expect(snapToGrid(15)).toBe(20);
      expect(snapToGrid(25)).toBe(20);
      expect(snapToGrid(30)).toBe(40);
    });
  });

  describe('Shape Selection', () => {
    it('should change selected shape', () => {
      const { setSelectedShape } = useLayoutStore.getState();
      
      setSelectedShape('circle');
      expect(useLayoutStore.getState().selectedShape).toBe('circle');
      
      setSelectedShape('diamond');
      expect(useLayoutStore.getState().selectedShape).toBe('diamond');
    });
  });
});
