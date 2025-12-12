import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  FaTimes,
  FaExpand,
  FaCompress,
  FaWindowMaximize,
  FaHeart,
  FaSignOutAlt,
  FaChevronRight,
  FaChevronLeft,
  FaCog,
  FaCheck,
} from 'react-icons/fa';
import { MdAspectRatio } from 'react-icons/md';

// Menu Item Component
const MenuItem = ({ 
  icon, 
  label, 
  shortcut, 
  hasSubmenu, 
  isActive, 
  onClick, 
  onMouseEnter,
  isFocused,
  checkmark,
}) => (
  <div
    className={`settings-menu-item ${isActive ? 'active' : ''} ${isFocused ? 'focused' : ''}`}
    onClick={onClick}
    onMouseEnter={onMouseEnter}
    role="menuitem"
    tabIndex={isFocused ? 0 : -1}
  >
    {checkmark !== undefined && (
      <span className="menu-checkmark">
        {checkmark && <FaCheck />}
      </span>
    )}
    <span className="menu-icon">{icon}</span>
    <span className="menu-label">{label}</span>
    {shortcut && <span className="menu-shortcut">{shortcut}</span>}
    {hasSubmenu && <span className="menu-arrow"><FaChevronRight /></span>}
  </div>
);

// Menu Divider Component
const MenuDivider = () => <div className="settings-menu-divider" />;

// Submenu Header Component
const SubmenuHeader = ({ title, onBack }) => (
  <div className="submenu-header" onClick={onBack}>
    <FaChevronLeft className="back-icon" />
    <span>{title}</span>
  </div>
);

export default function SettingsPanelModal({
  isOpen,
  onClose,
  // Frame Size props
  currentFrameSize = { scale: 1 },
  onFrameSizeChange,
  // Aspect Ratio props
  currentAspectRatio = { mode: 'default' },
  onAspectRatioChange,
  // Window Size props
  currentWindowSize = { preset: 'medium' },
  onWindowSizeChange,
  // Favorites props
  favorites = [],
  currentVideoId,
  onFavoriteSelect,
  onFavoriteToggle,
  // Exit props
  onExit,
}) {
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [customInputOpen, setCustomInputOpen] = useState(false);
  const [customInputType, setCustomInputType] = useState(null);
  const [customValues, setCustomValues] = useState({ width: '', height: '' });
  const [validationError, setValidationError] = useState('');
  
  const panelRef = useRef(null);
  const menuItemsRef = useRef([]);

  // Close panel on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (customInputOpen) {
          setCustomInputOpen(false);
        } else if (activeSubmenu) {
          setActiveSubmenu(null);
        } else {
          onClose();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, activeSubmenu, customInputOpen]);

  // Handle backdrop click
  const handleBackdropClick = useCallback((e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }, [onClose]);

  // Frame size options
  const frameSizeOptions = [
    { label: '50%', scale: 0.5 },
    { label: '100%', scale: 1.0 },
    { label: '150%', scale: 1.5 },
    { label: '200%', scale: 2.0 },
    { label: 'Custom...', scale: 'custom' },
  ];

  // Aspect ratio options
  const aspectRatioOptions = [
    { label: 'Default', mode: 'default' },
    { label: '16:9', mode: '16:9' },
    { label: '4:3', mode: '4:3' },
    { label: '21:9', mode: '21:9' },
    { label: '1:1', mode: '1:1' },
    { label: '2.35:1', mode: '2.35:1' },
    { label: 'Custom...', mode: 'custom' },
  ];

  // Window size options
  const windowSizeOptions = [
    { label: 'Small (640×480)', preset: 'small', width: 640, height: 480 },
    { label: 'Medium (1280×720)', preset: 'medium', width: 1280, height: 720 },
    { label: 'Large (1920×1080)', preset: 'large', width: 1920, height: 1080 },
    { label: 'Maximize', preset: 'maximize' },
    { label: 'Custom...', preset: 'custom' },
  ];

  // Handle frame size selection
  const handleFrameSizeSelect = (option) => {
    if (option.scale === 'custom') {
      setCustomInputType('frameSize');
      setCustomValues({ width: '', height: '' });
      setCustomInputOpen(true);
    } else {
      onFrameSizeChange?.({ scale: option.scale });
      setActiveSubmenu(null);
    }
  };

  // Handle aspect ratio selection
  const handleAspectRatioSelect = (option) => {
    if (option.mode === 'custom') {
      setCustomInputType('aspectRatio');
      setCustomValues({ width: '16', height: '9' });
      setCustomInputOpen(true);
    } else {
      onAspectRatioChange?.({ mode: option.mode });
      setActiveSubmenu(null);
    }
  };

  // Handle window size selection
  const handleWindowSizeSelect = (option) => {
    if (option.preset === 'custom') {
      setCustomInputType('windowSize');
      setCustomValues({ width: '1280', height: '720' });
      setCustomInputOpen(true);
    } else {
      onWindowSizeChange?.(option);
      setActiveSubmenu(null);
    }
  };

  // Validate custom input
  const validateCustomInput = () => {
    const width = parseInt(customValues.width);
    const height = parseInt(customValues.height);

    if (customInputType === 'frameSize' || customInputType === 'windowSize') {
      const minVal = customInputType === 'frameSize' ? 100 : 320;
      const maxVal = 7680;
      const minHeight = customInputType === 'windowSize' ? 240 : 100;

      if (isNaN(width) || isNaN(height)) {
        setValidationError('Please enter valid numbers');
        return false;
      }
      if (width < minVal || width > maxVal || height < minHeight || height > 4320) {
        setValidationError(`Dimensions must be between ${minVal}×${minHeight} and ${maxVal}×4320`);
        return false;
      }
    } else if (customInputType === 'aspectRatio') {
      if (isNaN(width) || isNaN(height) || width <= 0 || height <= 0) {
        setValidationError('Please enter valid positive numbers');
        return false;
      }
      const ratio = width / height;
      if (ratio < 0.1 || ratio > 10) {
        setValidationError('Aspect ratio must be between 0.1 and 10.0');
        return false;
      }
    }

    setValidationError('');
    return true;
  };

  // Handle custom input submit
  const handleCustomSubmit = () => {
    if (!validateCustomInput()) return;

    const width = parseInt(customValues.width);
    const height = parseInt(customValues.height);

    if (customInputType === 'frameSize') {
      onFrameSizeChange?.({ scale: 'custom', customWidth: width, customHeight: height });
    } else if (customInputType === 'aspectRatio') {
      onAspectRatioChange?.({ mode: 'custom', customWidth: width, customHeight: height });
    } else if (customInputType === 'windowSize') {
      onWindowSizeChange?.({ preset: 'custom', width, height });
    }

    setCustomInputOpen(false);
    setActiveSubmenu(null);
  };

  // Check if current video is in favorites
  const isCurrentFavorite = favorites.some(f => f.id === currentVideoId);

  // Render submenu content
  const renderSubmenu = () => {
    switch (activeSubmenu) {
      case 'frameSize':
        return (
          <div className="settings-submenu">
            <SubmenuHeader title="Frame Size" onBack={() => setActiveSubmenu(null)} />
            {frameSizeOptions.map((option, index) => (
              <MenuItem
                key={option.label}
                label={option.label}
                checkmark={currentFrameSize.scale === option.scale}
                onClick={() => handleFrameSizeSelect(option)}
              />
            ))}
          </div>
        );

      case 'aspectRatio':
        return (
          <div className="settings-submenu">
            <SubmenuHeader title="Aspect Ratio" onBack={() => setActiveSubmenu(null)} />
            {aspectRatioOptions.map((option, index) => (
              <MenuItem
                key={option.label}
                label={option.label}
                checkmark={currentAspectRatio.mode === option.mode}
                onClick={() => handleAspectRatioSelect(option)}
              />
            ))}
          </div>
        );

      case 'windowSize':
        return (
          <div className="settings-submenu">
            <SubmenuHeader title="Window Size" onBack={() => setActiveSubmenu(null)} />
            {windowSizeOptions.map((option, index) => (
              <MenuItem
                key={option.label}
                label={option.label}
                checkmark={currentWindowSize.preset === option.preset}
                onClick={() => handleWindowSizeSelect(option)}
              />
            ))}
          </div>
        );

      case 'favorites':
        return (
          <div className="settings-submenu">
            <SubmenuHeader title="Album/Favorites" onBack={() => setActiveSubmenu(null)} />
            <MenuItem
              icon={<FaHeart />}
              label={isCurrentFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
              onClick={() => onFavoriteToggle?.(currentVideoId)}
            />
            <MenuDivider />
            {favorites.length === 0 ? (
              <div className="empty-favorites">No favorites yet</div>
            ) : (
              favorites.map((video) => (
                <MenuItem
                  key={video.id}
                  label={video.title}
                  checkmark={video.id === currentVideoId}
                  onClick={() => {
                    onFavoriteSelect?.(video.id);
                    onClose();
                  }}
                />
              ))
            )}
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="settings-backdrop" onClick={handleBackdropClick} />
      <div className="settings-panel" ref={panelRef} role="dialog" aria-modal="true" aria-label="Settings">
        <div className="settings-header">
          <h2 className="settings-title">
            <FaCog /> Settings
          </h2>
          <button className="settings-close" onClick={onClose} aria-label="Close settings">
            <FaTimes />
          </button>
        </div>

        <div className="settings-content">
          {activeSubmenu ? (
            renderSubmenu()
          ) : (
            <div className="settings-menu" role="menu">
              <MenuItem
                icon={<FaExpand />}
                label="Frame Size"
                hasSubmenu
                onClick={() => setActiveSubmenu('frameSize')}
              />
              <MenuItem
                icon={<MdAspectRatio />}
                label="Aspect Ratio"
                hasSubmenu
                onClick={() => setActiveSubmenu('aspectRatio')}
              />
              <MenuItem
                icon={<FaWindowMaximize />}
                label="Window Size"
                hasSubmenu
                onClick={() => setActiveSubmenu('windowSize')}
              />
              <MenuDivider />
              <MenuItem
                icon={<FaHeart />}
                label="Album/Favorites"
                hasSubmenu
                onClick={() => setActiveSubmenu('favorites')}
              />
              <MenuDivider />
              <MenuItem
                icon={<FaSignOutAlt />}
                label="Exit"
                shortcut="Alt+F4"
                onClick={() => onExit?.()}
              />
            </div>
          )}
        </div>

        {/* Custom Input Dialog */}
        {customInputOpen && (
          <div className="custom-input-overlay">
            <div className="custom-input-dialog">
              <h3>
                {customInputType === 'frameSize' && 'Custom Frame Size'}
                {customInputType === 'aspectRatio' && 'Custom Aspect Ratio'}
                {customInputType === 'windowSize' && 'Custom Window Size'}
              </h3>
              <div className="custom-input-fields">
                <div className="input-group">
                  <label>{customInputType === 'aspectRatio' ? 'Width Ratio' : 'Width (px)'}</label>
                  <input
                    type="number"
                    value={customValues.width}
                    onChange={(e) => setCustomValues(v => ({ ...v, width: e.target.value }))}
                    min={customInputType === 'aspectRatio' ? 1 : (customInputType === 'windowSize' ? 320 : 100)}
                    max={customInputType === 'aspectRatio' ? 100 : 7680}
                  />
                </div>
                <span className="input-separator">×</span>
                <div className="input-group">
                  <label>{customInputType === 'aspectRatio' ? 'Height Ratio' : 'Height (px)'}</label>
                  <input
                    type="number"
                    value={customValues.height}
                    onChange={(e) => setCustomValues(v => ({ ...v, height: e.target.value }))}
                    min={customInputType === 'aspectRatio' ? 1 : (customInputType === 'windowSize' ? 240 : 100)}
                    max={customInputType === 'aspectRatio' ? 100 : 4320}
                  />
                </div>
              </div>
              {validationError && <div className="validation-error">{validationError}</div>}
              <div className="custom-input-actions">
                <button className="btn-cancel" onClick={() => setCustomInputOpen(false)}>Cancel</button>
                <button className="btn-apply" onClick={handleCustomSubmit}>Apply</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .settings-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          z-index: 9998;
          animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .settings-panel {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: linear-gradient(135deg, #1e1e2e 0%, #2d2d3d 100%);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
          min-width: 320px;
          max-width: 400px;
          max-height: 80vh;
          overflow: hidden;
          z-index: 9999;
          animation: slideUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translate(-50%, -45%);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }

        .settings-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .settings-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 18px;
          font-weight: 600;
          margin: 0;
          color: #ffffff;
        }

        .settings-close {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          border-radius: 8px;
          color: #888;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .settings-close:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
        }

        .settings-content {
          padding: 8px 0;
          max-height: 60vh;
          overflow-y: auto;
        }

        .settings-menu-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 20px;
          cursor: pointer;
          transition: all 0.15s ease;
          color: #e0e0e0;
          border-left: 3px solid transparent;
        }

        .settings-menu-item:hover,
        .settings-menu-item.focused {
          background: rgba(59, 130, 246, 0.15);
          border-left-color: #3b82f6;
          color: #ffffff;
        }

        .settings-menu-item.active {
          background: rgba(59, 130, 246, 0.2);
        }

        .menu-checkmark {
          width: 16px;
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #3b82f6;
          font-size: 12px;
        }

        .menu-icon {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #3b82f6;
        }

        .menu-label {
          flex: 1;
          font-size: 14px;
          font-weight: 500;
        }

        .menu-shortcut {
          font-size: 12px;
          color: #666;
          padding: 2px 8px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
          font-family: monospace;
        }

        .menu-arrow {
          color: #666;
          font-size: 12px;
        }

        .settings-menu-divider {
          height: 1px;
          background: rgba(255, 255, 255, 0.1);
          margin: 8px 0;
        }

        .settings-submenu {
          animation: slideIn 0.2s ease;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .submenu-header {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 20px;
          cursor: pointer;
          color: #3b82f6;
          font-weight: 600;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          transition: background 0.15s ease;
        }

        .submenu-header:hover {
          background: rgba(59, 130, 246, 0.1);
        }

        .back-icon {
          font-size: 14px;
        }

        .empty-favorites {
          padding: 20px;
          text-align: center;
          color: #666;
          font-style: italic;
        }

        /* Custom Input Dialog */
        .custom-input-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .custom-input-dialog {
          background: #2d2d3d;
          border-radius: 12px;
          padding: 24px;
          width: 100%;
        }

        .custom-input-dialog h3 {
          margin: 0 0 20px;
          color: #fff;
          font-size: 16px;
        }

        .custom-input-fields {
          display: flex;
          align-items: flex-end;
          gap: 12px;
          margin-bottom: 16px;
        }

        .input-group {
          flex: 1;
        }

        .input-group label {
          display: block;
          font-size: 12px;
          color: #888;
          margin-bottom: 6px;
        }

        .input-group input {
          width: 100%;
          padding: 10px 12px;
          background: #1e1e2e;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          color: #fff;
          font-size: 14px;
          outline: none;
          transition: border-color 0.15s ease;
        }

        .input-group input:focus {
          border-color: #3b82f6;
        }

        .input-separator {
          color: #666;
          font-size: 18px;
          padding-bottom: 10px;
        }

        .validation-error {
          color: #ef4444;
          font-size: 13px;
          margin-bottom: 16px;
        }

        .custom-input-actions {
          display: flex;
          gap: 12px;
        }

        .btn-cancel,
        .btn-apply {
          flex: 1;
          padding: 10px 16px;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-cancel {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
        }

        .btn-cancel:hover {
          background: rgba(255, 255, 255, 0.15);
        }

        .btn-apply {
          background: #3b82f6;
          color: #fff;
        }

        .btn-apply:hover {
          background: #2563eb;
        }

        /* Light mode support */
        :global(.light-mode) .settings-panel {
          background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);
          border-color: rgba(0, 0, 0, 0.1);
        }

        :global(.light-mode) .settings-title {
          color: #333;
        }

        :global(.light-mode) .settings-menu-item {
          color: #333;
        }

        :global(.light-mode) .settings-menu-item:hover {
          background: rgba(59, 130, 246, 0.1);
        }

        :global(.light-mode) .settings-menu-divider {
          background: rgba(0, 0, 0, 0.1);
        }

        :global(.light-mode) .submenu-header {
          border-bottom-color: rgba(0, 0, 0, 0.1);
        }

        :global(.light-mode) .custom-input-dialog {
          background: #fff;
        }

        :global(.light-mode) .custom-input-dialog h3 {
          color: #333;
        }

        :global(.light-mode) .input-group input {
          background: #f5f5f5;
          border-color: rgba(0, 0, 0, 0.1);
          color: #333;
        }

        /* Responsive */
        @media (max-width: 480px) {
          .settings-panel {
            min-width: 280px;
            max-width: 95vw;
          }

          .settings-menu-item {
            padding: 14px 16px;
          }
        }
      `}</style>
    </>
  );
}
