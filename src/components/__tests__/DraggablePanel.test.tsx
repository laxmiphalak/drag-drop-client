import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '../../test/utils';
import { DraggablePanel } from '../DraggablePanel';
import { useLayoutStore } from '../../store';
import { Panel } from '../../types';

describe('DraggablePanel', () => {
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
      selectedPanelId: null,
      dragState: { isDragging: false, panelId: null, startPos: null, offset: null },
      gridSize: 20,
      showGrid: true,
      selectedShape: 'rectangle',
    });
  });

  it('should render panel with correct label', () => {
    render(<DraggablePanel panel={mockPanel} />);
    
    expect(screen.getByText(/Test Panel/)).toBeInTheDocument();
  });

  it('should display position coordinates', () => {
    render(<DraggablePanel panel={mockPanel} />);
    
    expect(screen.getByText(/x: 100, y: 100/)).toBeInTheDocument();
  });

  it('should select panel on click', () => {
    render(<DraggablePanel panel={mockPanel} />);
    
    const panel = screen.getByRole('button', { name: /Test Panel/ });
    fireEvent.click(panel);
    
    expect(useLayoutStore.getState().selectedPanelId).toBe('test-panel-1');
  });

  it('should apply selected class when selected', () => {
    useLayoutStore.setState({ selectedPanelId: 'test-panel-1' });
    
    render(<DraggablePanel panel={mockPanel} />);
    
    const panel = screen.getByRole('button', { name: /Test Panel/ });
    expect(panel).toHaveClass('selected');
  });

  it('should remove panel when remove button is clicked', () => {
    render(<DraggablePanel panel={mockPanel} />);
    
    const removeButton = screen.getByRole('button', { name: /Remove Test Panel/ });
    fireEvent.click(removeButton);
    
    expect(useLayoutStore.getState().panels).toHaveLength(0);
  });

  it('should have correct ARIA attributes', () => {
    render(<DraggablePanel panel={mockPanel} />);
    
    const panel = screen.getByRole('button', { name: /Test Panel/ });
    expect(panel).toHaveAttribute('aria-grabbed', 'false');
    expect(panel).toHaveAttribute('tabIndex', '0');
  });

  it('should handle keyboard navigation', () => {
    useLayoutStore.setState({ selectedPanelId: 'test-panel-1' });
    
    render(<DraggablePanel panel={mockPanel} />);
    
    const panel = screen.getByRole('button', { name: /Test Panel/ });
    fireEvent.keyDown(panel, { key: 'ArrowRight' });
    
    const updatedPanel = useLayoutStore.getState().panels[0];
    expect(updatedPanel.x).toBe(120); // 100 + 20
  });

  it('should render different shapes correctly', () => {
    const circlePanel = { ...mockPanel, shape: 'circle' as const };
    const { rerender } = render(<DraggablePanel panel={circlePanel} />);
    
    expect(screen.getByRole('button')).toHaveClass('shape-circle');
    
    const diamondPanel = { ...mockPanel, shape: 'diamond' as const };
    rerender(<DraggablePanel panel={diamondPanel} />);
    
    expect(screen.getByRole('button')).toHaveClass('shape-diamond');
  });

  it('should show shape icon', () => {
    render(<DraggablePanel panel={mockPanel} />);
    
    // Rectangle icon
    expect(screen.getByText(/▭/)).toBeInTheDocument();
  });
});
