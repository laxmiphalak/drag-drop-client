export type ShapeType = 'rectangle' | 'circle' | 'diamond' | 'hexagon';

export interface Panel {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  label: string;
  shape: ShapeType;
}

export interface Position {
  x: number;
  y: number;
}

export interface DragState {
  isDragging: boolean;
  panelId: string | null;
  startPos: Position | null;
  offset: Position | null;
}
