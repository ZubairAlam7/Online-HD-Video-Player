import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import * as fc from 'fast-check';
import SettingsPanelModal from './SettingsPanelModal';

// Mock props factory
const createMockProps = (overrides = {}) => ({
  isOpen: false,
  onClose: vi.fn(),
  currentFrameSize: { scale: 1 },
  onFrameSizeChange: vi.fn(),
  currentAspectRatio: { mode: 'default' },
  onAspectRatioChange: vi.fn(),
  currentWindowSize: { preset: 'medium' },
  onWindowSizeChange: vi.fn(),
  favorites: [],
  currentVideoId: 'test-video-1',
  onFavoriteSelect: vi.fn(),
  onFavoriteToggle: vi.fn(),
  onExit: vi.fn(),
  ...overrides,
});

describe('SettingsPanelModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  /**
   * **Feature: settings-control-panel, Property 1: Settings panel visibility toggle**
   * *For any* initial panel state (open or closed), clicking the settings button 
   * should toggle the panel visibility to the opposite state
   * **Validates: Requirements 1.1**
   */
  describe('Property 1: Settings panel visibility toggle', () => {
    it('should render panel when isOpen is true and not render when false', () => {
      // Test with isOpen = false
      const propsClose = createMockProps({ isOpen: false });
      const { container: containerClosed, unmount: unmountClosed } = render(<SettingsPanelModal {...propsClose} />);
      expect(containerClosed.querySelector('.settings-panel')).not.toBeInTheDocument();
      unmountClosed();

      // Test with isOpen = true
      const propsOpen = createMockProps({ isOpen: true });
      const { unmount: unmountOpen } = render(<SettingsPanelModal {...propsOpen} />);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText('Settings')).toBeInTheDocument();
      unmountOpen();
    });

    it('should toggle visibility based on isOpen prop changes', () => {
      const props = createMockProps({ isOpen: false });
      const { rerender, container } = render(<SettingsPanelModal {...props} />);
      
      // Initially closed
      expect(container.querySelector('.settings-panel')).not.toBeInTheDocument();
      
      // Open the panel
      rerender(<SettingsPanelModal {...props} isOpen={true} />);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      
      // Close the panel
      rerender(<SettingsPanelModal {...props} isOpen={false} />);
      expect(container.querySelector('.settings-panel')).not.toBeInTheDocument();
    });

    it('property: visibility state matches isOpen prop for any boolean', () => {
      fc.assert(
        fc.property(fc.boolean(), (isOpen) => {
          cleanup();
          const props = createMockProps({ isOpen });
          const { container } = render(<SettingsPanelModal {...props} />);
          
          const panelExists = container.querySelector('.settings-panel') !== null;
          expect(panelExists).toBe(isOpen);
          
          cleanup();
          return true;
        }),
        { numRuns: 100 }
      );
    });
  });

  /**
   * **Feature: settings-control-panel, Property 3: Panel dismissal**
   * *For any* open settings panel, either clicking outside the panel or pressing 
   * the Escape key should close the panel and return to normal view
   * **Validates: Requirements 1.3, 1.4**
   */
  describe('Property 3: Panel dismissal', () => {
    it('should call onClose when backdrop is clicked', () => {
      const onClose = vi.fn();
      const props = createMockProps({ isOpen: true, onClose });
      render(<SettingsPanelModal {...props} />);
      
      // Click on backdrop
      const backdrop = document.querySelector('.settings-backdrop');
      expect(backdrop).toBeInTheDocument();
      fireEvent.click(backdrop);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should call onClose when Escape key is pressed', () => {
      const onClose = vi.fn();
      const props = createMockProps({ isOpen: true, onClose });
      render(<SettingsPanelModal {...props} />);
      
      // Press Escape key
      fireEvent.keyDown(document, { key: 'Escape' });
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should call onClose when close button is clicked', () => {
      const onClose = vi.fn();
      const props = createMockProps({ isOpen: true, onClose });
      render(<SettingsPanelModal {...props} />);
      
      // Click close button
      const closeButton = screen.getByLabelText('Close settings');
      fireEvent.click(closeButton);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should not call onClose when clicking inside the panel content', () => {
      const onClose = vi.fn();
      const props = createMockProps({ isOpen: true, onClose });
      render(<SettingsPanelModal {...props} />);
      
      // Click on a menu item (inside the panel)
      const menuItem = screen.getByText('Frame Size');
      fireEvent.click(menuItem);
      expect(onClose).not.toHaveBeenCalled();
    });

    it('property: dismissal methods always trigger onClose callback', () => {
      fc.assert(
        fc.property(
          fc.constantFrom('escape', 'backdrop', 'closeButton'),
          (dismissMethod) => {
            cleanup();
            const onClose = vi.fn();
            const props = createMockProps({ isOpen: true, onClose });
            render(<SettingsPanelModal {...props} />);
            
            if (dismissMethod === 'escape') {
              fireEvent.keyDown(document, { key: 'Escape' });
            } else if (dismissMethod === 'backdrop') {
              const backdrop = document.querySelector('.settings-backdrop');
              if (backdrop) fireEvent.click(backdrop);
            } else if (dismissMethod === 'closeButton') {
              const closeButton = screen.getByLabelText('Close settings');
              fireEvent.click(closeButton);
            }
            
            expect(onClose).toHaveBeenCalled();
            cleanup();
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  /**
   * **Feature: settings-control-panel, Property 2: Required menu items presence**
   * *For any* open settings panel, the rendered menu should contain all required 
   * categories: Frame Size, Aspect Ratio, Window Size, Album/Favorites, and Exit
   * **Validates: Requirements 1.2**
   */
  describe('Property 2: Required menu items presence', () => {
    it('should display all required menu items when panel is open', () => {
      const props = createMockProps({ isOpen: true });
      render(<SettingsPanelModal {...props} />);
      
      // Check all required menu items are present
      expect(screen.getByText('Frame Size')).toBeInTheDocument();
      expect(screen.getByText('Aspect Ratio')).toBeInTheDocument();
      expect(screen.getByText('Window Size')).toBeInTheDocument();
      expect(screen.getByText('Album/Favorites')).toBeInTheDocument();
      expect(screen.getByText('Exit')).toBeInTheDocument();
    });

    it('property: all required menu items are always present when panel is open', () => {
      const requiredItems = ['Frame Size', 'Aspect Ratio', 'Window Size', 'Album/Favorites', 'Exit'];
      
      fc.assert(
        fc.property(fc.constant(true), () => {
          cleanup();
          const props = createMockProps({ isOpen: true });
          render(<SettingsPanelModal {...props} />);
          
          requiredItems.forEach(item => {
            expect(screen.getByText(item)).toBeInTheDocument();
          });
          
          cleanup();
          return true;
        }),
        { numRuns: 100 }
      );
    });
  });

  /**
   * **Feature: settings-control-panel, Property 5: Preset frame size application**
   * *For any* preset frame size (50%, 100%, 150%, 200%), selecting it should result 
   * in the video dimensions being scaled by exactly that percentage of the original dimensions
   * **Validates: Requirements 2.2**
   */
  describe('Property 5: Preset frame size application', () => {
    const presetScales = [
      { label: '50%', scale: 0.5 },
      { label: '100%', scale: 1.0 },
      { label: '150%', scale: 1.5 },
      { label: '200%', scale: 2.0 },
    ];

    it('should display all preset frame size options in submenu', () => {
      const props = createMockProps({ isOpen: true });
      render(<SettingsPanelModal {...props} />);
      
      // Open Frame Size submenu
      fireEvent.click(screen.getByText('Frame Size'));
      
      // Check all preset options are present
      presetScales.forEach(preset => {
        expect(screen.getByText(preset.label)).toBeInTheDocument();
      });
      expect(screen.getByText('Custom...')).toBeInTheDocument();
    });

    it('should call onFrameSizeChange with correct scale when preset is selected', () => {
      const onFrameSizeChange = vi.fn();
      const props = createMockProps({ isOpen: true, onFrameSizeChange });
      render(<SettingsPanelModal {...props} />);
      
      // Open Frame Size submenu
      fireEvent.click(screen.getByText('Frame Size'));
      
      // Select 150% option
      fireEvent.click(screen.getByText('150%'));
      
      expect(onFrameSizeChange).toHaveBeenCalledWith({ scale: 1.5 });
    });

    it('property: selecting any preset scale calls onFrameSizeChange with that scale', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...presetScales),
          (preset) => {
            cleanup();
            const onFrameSizeChange = vi.fn();
            const props = createMockProps({ isOpen: true, onFrameSizeChange });
            render(<SettingsPanelModal {...props} />);
            
            // Open Frame Size submenu
            fireEvent.click(screen.getByText('Frame Size'));
            
            // Select the preset
            fireEvent.click(screen.getByText(preset.label));
            
            expect(onFrameSizeChange).toHaveBeenCalledWith({ scale: preset.scale });
            cleanup();
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should show checkmark on currently selected frame size', () => {
      const props = createMockProps({ 
        isOpen: true, 
        currentFrameSize: { scale: 1.5 } 
      });
      render(<SettingsPanelModal {...props} />);
      
      // Open Frame Size submenu
      fireEvent.click(screen.getByText('Frame Size'));
      
      // The 150% option should have a checkmark (FaCheck icon)
      const menuItems = document.querySelectorAll('.settings-menu-item');
      const selectedItem = Array.from(menuItems).find(item => 
        item.textContent.includes('150%')
      );
      expect(selectedItem?.querySelector('.menu-checkmark svg')).toBeInTheDocument();
    });
  });

  /**
   * **Feature: settings-control-panel, Property 6: Frame size validation**
   * *For any* custom frame size input, the system should accept values where width 
   * and height are integers between 100 and 7680 pixels (inclusive), and reject all other values
   * **Validates: Requirements 2.4**
   */
  describe('Property 6: Frame size validation', () => {
    const openCustomFrameSizeDialog = () => {
      fireEvent.click(screen.getByText('Frame Size'));
      fireEvent.click(screen.getByText('Custom...'));
    };

    it('should open custom input dialog when Custom... is selected', () => {
      const props = createMockProps({ isOpen: true });
      render(<SettingsPanelModal {...props} />);
      
      openCustomFrameSizeDialog();
      
      expect(screen.getByText('Custom Frame Size')).toBeInTheDocument();
      expect(screen.getByText('Width (px)')).toBeInTheDocument();
      expect(screen.getByText('Height (px)')).toBeInTheDocument();
    });

    it('should accept valid frame size dimensions', () => {
      const onFrameSizeChange = vi.fn();
      const props = createMockProps({ isOpen: true, onFrameSizeChange });
      render(<SettingsPanelModal {...props} />);
      
      openCustomFrameSizeDialog();
      
      // Enter valid dimensions
      const inputs = document.querySelectorAll('.custom-input-dialog input');
      fireEvent.change(inputs[0], { target: { value: '1920' } });
      fireEvent.change(inputs[1], { target: { value: '1080' } });
      
      // Click Apply
      fireEvent.click(screen.getByText('Apply'));
      
      expect(onFrameSizeChange).toHaveBeenCalledWith({
        scale: 'custom',
        customWidth: 1920,
        customHeight: 1080,
      });
    });

    it('should reject frame size below minimum (100px)', () => {
      const onFrameSizeChange = vi.fn();
      const props = createMockProps({ isOpen: true, onFrameSizeChange });
      render(<SettingsPanelModal {...props} />);
      
      openCustomFrameSizeDialog();
      
      // Enter invalid dimensions (below minimum)
      const inputs = document.querySelectorAll('.custom-input-dialog input');
      fireEvent.change(inputs[0], { target: { value: '50' } });
      fireEvent.change(inputs[1], { target: { value: '50' } });
      
      // Click Apply
      fireEvent.click(screen.getByText('Apply'));
      
      // Should show validation error
      expect(screen.getByText(/Dimensions must be between/)).toBeInTheDocument();
      expect(onFrameSizeChange).not.toHaveBeenCalled();
    });

    it('should reject frame size above maximum (7680px)', () => {
      const onFrameSizeChange = vi.fn();
      const props = createMockProps({ isOpen: true, onFrameSizeChange });
      render(<SettingsPanelModal {...props} />);
      
      openCustomFrameSizeDialog();
      
      // Enter invalid dimensions (above maximum)
      const inputs = document.querySelectorAll('.custom-input-dialog input');
      fireEvent.change(inputs[0], { target: { value: '8000' } });
      fireEvent.change(inputs[1], { target: { value: '5000' } });
      
      // Click Apply
      fireEvent.click(screen.getByText('Apply'));
      
      // Should show validation error
      expect(screen.getByText(/Dimensions must be between/)).toBeInTheDocument();
      expect(onFrameSizeChange).not.toHaveBeenCalled();
    });

    it('property: valid frame sizes (100-7680) are accepted', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 100, max: 7680 }),
          fc.integer({ min: 100, max: 4320 }),
          (width, height) => {
            cleanup();
            const onFrameSizeChange = vi.fn();
            const props = createMockProps({ isOpen: true, onFrameSizeChange });
            render(<SettingsPanelModal {...props} />);
            
            // Open custom dialog
            fireEvent.click(screen.getByText('Frame Size'));
            fireEvent.click(screen.getByText('Custom...'));
            
            // Enter valid dimensions
            const inputs = document.querySelectorAll('.custom-input-dialog input');
            fireEvent.change(inputs[0], { target: { value: String(width) } });
            fireEvent.change(inputs[1], { target: { value: String(height) } });
            
            // Click Apply
            fireEvent.click(screen.getByText('Apply'));
            
            // Should call onFrameSizeChange with the values
            expect(onFrameSizeChange).toHaveBeenCalledWith({
              scale: 'custom',
              customWidth: width,
              customHeight: height,
            });
            
            cleanup();
            return true;
          }
        ),
        { numRuns: 50 } // Reduced for performance - DOM operations are expensive
      );
    }, 30000); // Extended timeout for property test

    it('property: invalid frame sizes (outside 100-7680) are rejected', () => {
      fc.assert(
        fc.property(
          fc.oneof(
            fc.integer({ min: -1000, max: 99 }),  // Below minimum
            fc.integer({ min: 7681, max: 10000 }) // Above maximum
          ),
          (invalidDimension) => {
            cleanup();
            const onFrameSizeChange = vi.fn();
            const props = createMockProps({ isOpen: true, onFrameSizeChange });
            render(<SettingsPanelModal {...props} />);
            
            // Open custom dialog
            fireEvent.click(screen.getByText('Frame Size'));
            fireEvent.click(screen.getByText('Custom...'));
            
            // Enter invalid width
            const inputs = document.querySelectorAll('.custom-input-dialog input');
            fireEvent.change(inputs[0], { target: { value: String(invalidDimension) } });
            fireEvent.change(inputs[1], { target: { value: '500' } }); // Valid height
            
            // Click Apply
            fireEvent.click(screen.getByText('Apply'));
            
            // Should NOT call onFrameSizeChange
            expect(onFrameSizeChange).not.toHaveBeenCalled();
            
            cleanup();
            return true;
          }
        ),
        { numRuns: 50 } // Reduced for performance - DOM operations are expensive
      );
    }, 30000); // Extended timeout for property test

    it('should close custom dialog when Cancel is clicked', () => {
      const props = createMockProps({ isOpen: true });
      render(<SettingsPanelModal {...props} />);
      
      openCustomFrameSizeDialog();
      expect(screen.getByText('Custom Frame Size')).toBeInTheDocument();
      
      // Click Cancel
      fireEvent.click(screen.getByText('Cancel'));
      
      // Dialog should be closed
      expect(screen.queryByText('Custom Frame Size')).not.toBeInTheDocument();
    });
  });

  /**
   * **Feature: settings-control-panel, Property 7: Aspect ratio preservation during frame size change**
   * *For any* frame size change that does not explicitly modify aspect ratio, the video's 
   * aspect ratio (width/height) should remain constant before and after the change
   * **Validates: Requirements 2.5**
   */
  describe('Property 7: Aspect ratio preservation during frame size change', () => {
    it('should not call onAspectRatioChange when frame size is changed', () => {
      const onFrameSizeChange = vi.fn();
      const onAspectRatioChange = vi.fn();
      const props = createMockProps({ 
        isOpen: true, 
        onFrameSizeChange,
        onAspectRatioChange,
      });
      render(<SettingsPanelModal {...props} />);
      
      // Open Frame Size submenu and select a preset
      fireEvent.click(screen.getByText('Frame Size'));
      fireEvent.click(screen.getByText('150%'));
      
      // Frame size should change
      expect(onFrameSizeChange).toHaveBeenCalled();
      // Aspect ratio should NOT change
      expect(onAspectRatioChange).not.toHaveBeenCalled();
    });

    it('property: frame size changes never trigger aspect ratio changes', () => {
      const presetScales = [
        { label: '50%', scale: 0.5 },
        { label: '100%', scale: 1.0 },
        { label: '150%', scale: 1.5 },
        { label: '200%', scale: 2.0 },
      ];

      fc.assert(
        fc.property(
          fc.constantFrom(...presetScales),
          (preset) => {
            cleanup();
            const onFrameSizeChange = vi.fn();
            const onAspectRatioChange = vi.fn();
            const props = createMockProps({ 
              isOpen: true, 
              onFrameSizeChange,
              onAspectRatioChange,
            });
            render(<SettingsPanelModal {...props} />);
            
            // Open Frame Size submenu and select preset
            fireEvent.click(screen.getByText('Frame Size'));
            fireEvent.click(screen.getByText(preset.label));
            
            // Aspect ratio should never be called
            expect(onAspectRatioChange).not.toHaveBeenCalled();
            
            cleanup();
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('property: custom frame size changes never trigger aspect ratio changes', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 100, max: 7680 }),
          fc.integer({ min: 100, max: 4320 }),
          (width, height) => {
            cleanup();
            const onFrameSizeChange = vi.fn();
            const onAspectRatioChange = vi.fn();
            const props = createMockProps({ 
              isOpen: true, 
              onFrameSizeChange,
              onAspectRatioChange,
            });
            render(<SettingsPanelModal {...props} />);
            
            // Open custom frame size dialog
            fireEvent.click(screen.getByText('Frame Size'));
            fireEvent.click(screen.getByText('Custom...'));
            
            // Enter custom dimensions
            const inputs = document.querySelectorAll('.custom-input-dialog input');
            fireEvent.change(inputs[0], { target: { value: String(width) } });
            fireEvent.change(inputs[1], { target: { value: String(height) } });
            
            // Apply
            fireEvent.click(screen.getByText('Apply'));
            
            // Aspect ratio should never be called
            expect(onAspectRatioChange).not.toHaveBeenCalled();
            
            cleanup();
            return true;
          }
        ),
        { numRuns: 50 } // Reduced for performance - DOM operations are expensive
      );
    }, 30000); // Extended timeout for property test
  });
});
