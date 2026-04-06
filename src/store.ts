import { create } from 'zustand';
import { Panel, DragState, Position, ShapeType } from './types';

interface LayoutStore {
  // State
  panels: Panel[];
  selectedPanelId: string | null;
  dragState: DragState;
  gridSize: number;
  showGrid: boolean;
  selectedShape: ShapeType;
  
  // Panel actions
  addPanel: (shape?: ShapeType) => void;
  setSelectedShape: (shape: ShapeType) => void;
  removePanel: (id: string) => void;
  updatePanelPosition: (id: string, x: number, y: number) => void;
  selectPanel: (id: string | null) => void;
  clearAllPanels: () => void;
  
  // Drag actions
  startDrag: (panelId: string, startPos: Position, offset: Position) => void;
  updateDrag: (currentPos: Position) => void;
  endDrag: () => void;
  
  // Grid actions
  toggleGrid: () => void;
  snapToGrid: (value: number) => number;
}

const COLORS = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#06b6d4', // cyan
];

let panelCounter = 0;

export const useLayoutStore = create<LayoutStore>((set, get) => ({
  // Initial state
  panels: [],
  selectedPanelId: null,
  dragState: {
    isDragging: false,
    panelId: null,
    startPos: null,
    offset: null,
  },
  gridSize: 20,
  showGrid: true,
  selectedShape: 'rectangle',

  // Panel actions
  addPanel: (shape?: ShapeType) => {
    const shapeToUse = shape || get().selectedShape;
    const newPanel: Panel = {
      id: `panel-${++panelCounter}`,
      x: 100 + (panelCounter * 20) % 200,
      y: 100 + (panelCounter * 20) % 200,
      width: 200,
      height: 150,
      color: COLORS[panelCounter % COLORS.length],
      label: `Panel ${panelCounter}`,
      shape: shapeToUse,
    };
    
    set((state) => ({
      panels: [...state.panels, newPanel],
      selectedPanelId: newPanel.id,
    }));
  },

  removePanel: (id: string) => {
    set((state) => ({
      panels: state.panels.filter((p) => p.id !== id),
      selectedPanelId: state.selectedPanelId === id ? null : state.selectedPanelId,
    }));
  },

  updatePanelPosition: (id: string, x: number, y: number) => {
    const { snapToGrid } = get();
    const snappedX = snapToGrid(x);
    const snappedY = snapToGrid(y);
    
    set((state) => ({
      panels: state.panels.map((panel) =>
        panel.id === id
          ? { ...panel, x: snappedX, y: snappedY }
          : panel
      ),
    }));
  },

  selectPanel: (id: string | null) => {
    set({ selectedPanelId: id });
  },

  clearAllPanels: () => {
    set({ panels: [], selectedPanelId: null });
    panelCounter = 0;
  },

  // Drag actions
  startDrag: (panelId: string, startPos: Position, offset: Position) => {
    set({
      dragState: {
        isDragging: true,
        panelId,
        startPos,
        offset,
      },
      selectedPanelId: panelId,
    });
  },

  updateDrag: (currentPos: Position) => {
    const { dragState, updatePanelPosition } = get();
    
    if (!dragState.isDragging || !dragState.panelId || !dragState.offset) {
      return;
    }

    const newX = currentPos.x - dragState.offset.x;
    const newY = currentPos.y - dragState.offset.y;
    
    updatePanelPosition(dragState.panelId, newX, newY);
  },

  endDrag: () => {
    set({
      dragState: {
        isDragging: false,
        panelId: null,
        startPos: null,
        offset: null,
      },
    });
  },

  // Grid actions
  toggleGrid: () => {
    set((state) => ({ showGrid: !state.showGrid }));
  },

  snapToGrid: (value: number) => {
    const { gridSize } = get();
    return Math.round(value / gridSize) * gridSize;
  },

  setSelectedShape: (shape: ShapeType) => {
    set({ selectedShape: shape });
  },
}));
