import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '../test/utils';
import { LayoutBuilder } from '../components/LayoutBuilder';
import { useLayoutStore } from '../store';

describe('Integration Tests - Full User Workflows', () => {
  beforeEach(() => {
    useLayoutStore.setState({
      panels: [],
      selectedPanelId: null,
      dragState: { isDragging: false, panelId: null, startPos: null, offset: null },
      gridSize: 20,
      showGrid: true,
      selectedShape: 'rectangle',
    });
  });

  it('should complete full panel creation and manipulation workflow', () => {
    render(<LayoutBuilder />);
    
    // Step 1: Verify initial state
    expect(screen.getByText('No Panels Yet')).toBeInTheDocument();
    expect(screen.getByText('0 panels')).toBeInTheDocument();
    
    // Step 2: Add a panel
    const addButton = screen.getByRole('button', { name: /Add Panel/ });
    fireEvent.click(addButton);
    
    // Step 3: Verify panel was added
    expect(screen.getByText('1 panel')).toBeInTheDocument();
    expect(screen.getByText(/Panel 1/)).toBeInTheDocument();
    
    // Step 4: Select the panel
    const panel = screen.getByRole('button', { name: /Panel 1/ });
    fireEvent.click(panel);
    expect(useLayoutStore.getState().selectedPanelId).toBeTruthy();
    
    // Step 5: Move panel with keyboard
    fireEvent.keyDown(panel, { key: 'ArrowRight' });
    fireEvent.keyDown(panel, { key: 'ArrowDown' });
    
    const movedPanel = useLayoutStore.getState().panels[0];
    expect(movedPanel.x).toBeGreaterThan(100);
    expect(movedPanel.y).toBeGreaterThan(100);
  });

  it('should create multiple panels with different shapes', () => {
    render(<LayoutBuilder />);
    
    // Add rectangle
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    expect(useLayoutStore.getState().panels[0].shape).toBe('rectangle');
    
    // Change to circle and add
    fireEvent.click(screen.getByRole('button', { name: /Select Circle shape/ }));
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    expect(useLayoutStore.getState().panels[1].shape).toBe('circle');
    
    // Change to diamond and add
    fireEvent.click(screen.getByRole('button', { name: /Select Diamond shape/ }));
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    expect(useLayoutStore.getState().panels[2].shape).toBe('diamond');
    
    // Verify all panels exist
    expect(screen.getByText('3 panels')).toBeInTheDocument();
    expect(useLayoutStore.getState().panels).toHaveLength(3);
  });

  it('should remove individual panels', () => {
    render(<LayoutBuilder />);
    
    // Add multiple panels
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    
    expect(screen.getByText('3 panels')).toBeInTheDocument();
    
    // Remove one panel
    const removeButtons = screen.getAllByRole('button', { name: /Remove Panel/ });
    fireEvent.click(removeButtons[0]);
    
    expect(screen.getByText('2 panels')).toBeInTheDocument();
    expect(useLayoutStore.getState().panels).toHaveLength(2);
  });

  it('should handle panel selection and deselection', () => {
    render(<LayoutBuilder />);
    
    // Add panels
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    
    const panels = screen.getAllByRole('button', { name: /Panel \d+/ });
    
    // Select first panel
    fireEvent.click(panels[0]);
    expect(panels[0]).toHaveClass('selected');
    
    // Select second panel
    fireEvent.click(panels[1]);
    expect(panels[1]).toHaveClass('selected');
    expect(panels[0]).not.toHaveClass('selected');
    
    // Deselect by clicking canvas
    const canvas = screen.getByRole('application');
    fireEvent.click(canvas);
    expect(useLayoutStore.getState().selectedPanelId).toBeNull();
  });

  it('should toggle grid visibility', () => {
    render(<LayoutBuilder />);
    
    const checkbox = screen.getByRole('checkbox', { name: /Toggle grid visibility/ });
    
    // Initially checked
    expect(checkbox).toBeChecked();
    expect(useLayoutStore.getState().showGrid).toBe(true);
    
    // Toggle off
    fireEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
    expect(useLayoutStore.getState().showGrid).toBe(false);
    
    // Toggle back on
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(useLayoutStore.getState().showGrid).toBe(true);
  });

  it('should clear all panels at once', () => {
    render(<LayoutBuilder />);
    
    // Add multiple panels
    const addButton = screen.getByRole('button', { name: /Add Panel/ });
    fireEvent.click(addButton);
    fireEvent.click(addButton);
    fireEvent.click(addButton);
    
    expect(screen.getByText('3 panels')).toBeInTheDocument();
    
    // Clear all
    const clearButton = screen.getByRole('button', { name: /Clear All/ });
    fireEvent.click(clearButton);
    
    expect(screen.getByText('0 panels')).toBeInTheDocument();
    expect(screen.getByText('No Panels Yet')).toBeInTheDocument();
    expect(useLayoutStore.getState().panels).toHaveLength(0);
  });

  it('should use keyboard shortcuts to navigate and delete panels', () => {
    render(<LayoutBuilder />);
    
    // Add a panel
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    
    const panel = screen.getByRole('button', { name: /Panel 1/ });
    
    // Click to select
    fireEvent.click(panel);
    expect(useLayoutStore.getState().selectedPanelId).toBeTruthy();
    
    // Move with arrow keys
    const initialPanel = useLayoutStore.getState().panels[0];
    fireEvent.keyDown(panel, { key: 'ArrowUp' });
    
    let currentPanel = useLayoutStore.getState().panels[0];
    expect(currentPanel.y).toBeLessThan(initialPanel.y);
    
    // Delete with keyboard
    fireEvent.keyDown(panel, { key: 'Delete' });
    expect(useLayoutStore.getState().panels).toHaveLength(0);
  });

  it('should handle fast movement with Shift key', () => {
    render(<LayoutBuilder />);
    
    // Add and select panel
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    const panel = screen.getByRole('button', { name: /Panel 1/ });
    fireEvent.click(panel);
    
    const initialPanel = useLayoutStore.getState().panels[0];
    const initialX = initialPanel.x;
    
    // Move with Shift (should move 2x grid size)
    fireEvent.keyDown(panel, { key: 'ArrowRight', shiftKey: true });
    
    const movedPanel = useLayoutStore.getState().panels[0];
    expect(movedPanel.x - initialX).toBe(40); // 20 * 2
  });

  it('should maintain panel positions when adding/removing other panels', () => {
    render(<LayoutBuilder />);
    
    // Add three panels
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    fireEvent.click(screen.getByRole('button', { name: /Add Panel/ }));
    
    // Get second panel position
    const secondPanel = useLayoutStore.getState().panels[1];
    const secondPanelX = secondPanel.x;
    const secondPanelY = secondPanel.y;
    
    // Remove first panel
    const removeButtons = screen.getAllByRole('button', { name: /Remove Panel/ });
    fireEvent.click(removeButtons[0]);
    
    // Check second panel (now first) kept its position
    const updatedSecondPanel = useLayoutStore.getState().panels[0];
    expect(updatedSecondPanel.x).toBe(secondPanelX);
    expect(updatedSecondPanel.y).toBe(secondPanelY);
  });
});
