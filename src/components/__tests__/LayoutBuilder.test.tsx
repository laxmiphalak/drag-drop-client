import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '../../test/utils';
import { LayoutBuilder } from '../LayoutBuilder';
import { useLayoutStore } from '../../store';

describe('LayoutBuilder', () => {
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

  it('should render toolbar with controls', () => {
    render(<LayoutBuilder />);
    
    expect(screen.getByRole('button', { name: /Add Panel/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Clear All/ })).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: /Toggle grid visibility/ })).toBeInTheDocument();
  });

  it('should render shape selector buttons', () => {
    render(<LayoutBuilder />);
    
    expect(screen.getByRole('button', { name: /Select Rectangle shape/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Select Circle shape/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Select Diamond shape/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Select Hexagon shape/ })).toBeInTheDocument();
  });

  it('should add panel when Add Panel button is clicked', () => {
    render(<LayoutBuilder />);
    
    const addButton = screen.getByRole('button', { name: /Add Panel/ });
    fireEvent.click(addButton);
    
    expect(useLayoutStore.getState().panels).toHaveLength(1);
  });

  it('should display panel count', () => {
    render(<LayoutBuilder />);
    
    expect(screen.getByText('0 panels')).toBeInTheDocument();
    
    const addButton = screen.getByRole('button', { name: /Add Panel/ });
    fireEvent.click(addButton);
    
    expect(screen.getByText('1 panel')).toBeInTheDocument();
    
    fireEvent.click(addButton);
    expect(screen.getByText('2 panels')).toBeInTheDocument();
  });

  it('should toggle grid visibility', () => {
    render(<LayoutBuilder />);
    
    const checkbox = screen.getByRole('checkbox', { name: /Toggle grid visibility/ });
    expect(checkbox).toBeChecked();
    
    fireEvent.click(checkbox);
    expect(useLayoutStore.getState().showGrid).toBe(false);
    
    fireEvent.click(checkbox);
    expect(useLayoutStore.getState().showGrid).toBe(true);
  });

  it('should clear all panels', () => {
    useLayoutStore.getState().addPanel();
    useLayoutStore.getState().addPanel();
    
    render(<LayoutBuilder />);
    
    expect(useLayoutStore.getState().panels).toHaveLength(2);
    
    const clearButton = screen.getByRole('button', { name: /Clear All/ });
    fireEvent.click(clearButton);
    
    expect(useLayoutStore.getState().panels).toHaveLength(0);
  });

  it('should disable Clear All button when no panels', () => {
    render(<LayoutBuilder />);
    
    const clearButton = screen.getByRole('button', { name: /Clear All/ });
    expect(clearButton).toBeDisabled();
    
    const addButton = screen.getByRole('button', { name: /Add Panel/ });
    fireEvent.click(addButton);
    
    expect(clearButton).not.toBeDisabled();
  });

  it('should change selected shape', () => {
    render(<LayoutBuilder />);
    
    const circleButton = screen.getByRole('button', { name: /Select Circle shape/ });
    fireEvent.click(circleButton);
    
    expect(useLayoutStore.getState().selectedShape).toBe('circle');
    expect(circleButton).toHaveAttribute('aria-pressed', 'true');
  });

  it('should show empty state when no panels', () => {
    render(<LayoutBuilder />);
    
    expect(screen.getByText('No Panels Yet')).toBeInTheDocument();
    expect(screen.getByText(/Click "Add Panel" to get started/)).toBeInTheDocument();
  });

  it('should render panels when they exist', () => {
    useLayoutStore.getState().addPanel();
    
    render(<LayoutBuilder />);
    
    expect(screen.getByText(/Panel 1/)).toBeInTheDocument();
  });

  it('should deselect panel when clicking on canvas', () => {
    useLayoutStore.getState().addPanel();
    const panelId = useLayoutStore.getState().panels[0].id;
    useLayoutStore.setState({ selectedPanelId: panelId });
    
    render(<LayoutBuilder />);
    
    const canvas = screen.getByRole('application');
    fireEvent.click(canvas);
    
    expect(useLayoutStore.getState().selectedPanelId).toBeNull();
  });
});
