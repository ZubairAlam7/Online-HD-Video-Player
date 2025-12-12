import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  FaFolder,
  FaLink,
  FaFileImport,
  FaCopy,
  FaDesktop,
  FaHeart,
  FaSignOutAlt,
  FaImage,
  FaTv,
  FaPlay,
  FaStop,
  FaVolumeUp,
  FaVolumeMute,
  FaMusic,
  FaVideo
} from 'react-icons/fa';
import './ContextMenu.css';

export default function ContextMenu({ onFileUpload }) {
  const [showMenu, setShowMenu] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  // 'open', 'playback', 'video', 'audio', 'album'
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });

  const menuRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleContextMenu = (e) => {
    e.preventDefault();
    setMenuPosition({ x: e.clientX, y: e.clientY });
    setShowMenu(true);
    setActiveSubmenu(null);
  };

  const handleClickOutside = (e) => {
    if (menuRef.current && !menuRef.current.contains(e.target)) {
      setShowMenu(false);
      setActiveSubmenu(null);
    }
  };

  useEffect(() => {
    if (showMenu) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showMenu]);

  const handleFileInputChange = (e) => {
    if (onFileUpload) {
      onFileUpload(e);
    }
    closeMenu();
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
    closeMenu();
  };

  const closeMenu = () => {
    setShowMenu(false);
    setActiveSubmenu(null);
  };

  const handleExit = () => {
    if (globalThis.confirm('Are you sure you want to exit?')) {
      globalThis.location.href = '/'; // Or standard window.close() behavior for desktop apps
    }
    closeMenu();
  };

  const handleKeyDown = (e, action) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  };

  // Submenu handlers for nesting
  // We need a way to keep the main menu active when a submenu is interacted with.
  // The current logic uses onMouseEnter/Leave which works for desktop hovering.

  return (
    <>
      <section
        onContextMenu={handleContextMenu}
        style={{ width: '100%', height: '100%' }}
        aria-label="Video Player Click Area"
      >
        {showMenu && (
          <div
            ref={menuRef}
            className="context-menu"
            style={{
              position: 'fixed',
              left: `${menuPosition.x}px`,
              top: `${menuPosition.y}px`,
            }}
            role="menu"
          >
            {/* 1. OPEN */}
            <div
              className="menu-item has-submenu"
              onMouseEnter={() => setActiveSubmenu('open')}
              onMouseLeave={() => setActiveSubmenu(null)}
              role="menuitem"
              aria-haspopup="true"
              aria-expanded={activeSubmenu === 'open'}
              tabIndex="0"
            >
              <span className="menu-icon"><FaFolder /></span>
              <span className="menu-label">Open</span>
              <span className="menu-arrow">›</span>

              {activeSubmenu === 'open' && (
                <div className="submenu" role="menu">
                  <div
                    className="menu-item"
                    onClick={openFileDialog}
                    onKeyDown={(e) => handleKeyDown(e, openFileDialog)}
                    role="menuitem"
                    tabIndex="0"
                  >
                    <span className="menu-icon"><FaFileImport /></span>
                    <span className="menu-label">Open File(s)...</span>
                    <span className="menu-shortcut">Ctrl+O</span>
                  </div>
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-icon"><FaLink /></span>
                    <span className="menu-label">Open URL...</span>
                    <span className="menu-shortcut">Ctrl+U</span>
                  </div>
                  <div className="menu-divider"></div>
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-icon"><FaCopy /></span>
                    <span className="menu-label">Open from Clipboard</span>
                    <span className="menu-shortcut">Ctrl+V</span>
                  </div>
                </div>
              )}
            </div>

            <div className="menu-divider"></div>

            {/* 2. PLAYBACK */}
            <div
              className="menu-item has-submenu"
              onMouseEnter={() => setActiveSubmenu('playback')}
              onMouseLeave={() => setActiveSubmenu(null)}
              role="menuitem"
              aria-haspopup="true"
              aria-expanded={activeSubmenu === 'playback'}
              tabIndex="0"
            >
              <span className="menu-icon"><FaPlay /></span>
              <span className="menu-label">Playback</span>
              <span className="menu-arrow">›</span>

              {activeSubmenu === 'playback' && (
                <div className="submenu" role="menu">
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-icon"><FaPlay /></span>
                    <span className="menu-label">Play/Pause</span>
                    <span className="menu-shortcut">Space</span>
                  </div>
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-icon"><FaStop /></span>
                    <span className="menu-label">Stop</span>
                    <span className="menu-shortcut">.</span>
                  </div>
                  <div className="menu-divider"></div>
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-label indent">Speed</span>
                    <span className="menu-arrow">›</span>
                  </div>
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-label indent">Jump to...</span>
                  </div>
                </div>
              )}
            </div>

            {/* 3. VIDEO */}
            <div
              className="menu-item has-submenu"
              onMouseEnter={() => setActiveSubmenu('video')}
              onMouseLeave={() => setActiveSubmenu(null)}
              role="menuitem"
              aria-haspopup="true"
              aria-expanded={activeSubmenu === 'video'}
              tabIndex="0"
            >
              <span className="menu-icon"><FaVideo /></span>
              <span className="menu-label">Video</span>
              <span className="menu-arrow">›</span>

              {activeSubmenu === 'video' && (
                <div className="submenu" role="menu">
                  {/* Nested Submenus are tricky with simplistic onMouseEnter/Leave state. 
                      For now we list them as items or direct nested headers.
                      To simulate deep nesting without complex state, we just list "Frame Size >" items inside here.
                  */}
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-icon"><FaImage /></span>
                    <span className="menu-label">Frame Size</span>
                    <span className="menu-arrow">›</span>
                    {/* Note: Deep nesting requires recursive component or complex state. 
                        Given current simple implementation, we'll keep it flat or context-limited.
                        If strict nesting is needed, we need a better menu system.
                        For this iteration, we keep the previous items as children of Video.
                    */}
                  </div>
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-icon"><FaDesktop /></span>
                    <span className="menu-label">Aspect Ratio</span>
                    <span className="menu-arrow">›</span>
                  </div>
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-icon"><FaTv /></span>
                    <span className="menu-label">Window Size</span>
                    <span className="menu-arrow">›</span>
                  </div>
                  <div className="menu-divider"></div>
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-label indent">Fullscreen (Keep AR)</span>
                    <span className="menu-shortcut">Enter</span>
                  </div>
                </div>
              )}
            </div>

            {/* 4. AUDIO */}
            <div
              className="menu-item has-submenu"
              onMouseEnter={() => setActiveSubmenu('audio')}
              onMouseLeave={() => setActiveSubmenu(null)}
              role="menuitem"
              aria-haspopup="true"
              aria-expanded={activeSubmenu === 'audio'}
              tabIndex="0"
            >
              <span className="menu-icon"><FaMusic /></span>
              <span className="menu-label">Audio</span>
              <span className="menu-arrow">›</span>

              {activeSubmenu === 'audio' && (
                <div className="submenu" role="menu">
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-icon"><FaVolumeUp /></span>
                    <span className="menu-label">Volume Up</span>
                    <span className="menu-shortcut">↑</span>
                  </div>
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-icon"><FaVolumeMute /></span>
                    <span className="menu-label">Mute/Unmute</span>
                    <span className="menu-shortcut">M</span>
                  </div>
                  <div className="menu-divider"></div>
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-label indent">Select Stream</span>
                    <span className="menu-arrow">›</span>
                  </div>
                </div>
              )}
            </div>

            <div className="menu-divider"></div>

            {/* 6. ALBUM/FAVORITES (Placed here per standard flow or user request) */}
            <div
              className="menu-item has-submenu"
              onMouseEnter={() => setActiveSubmenu('album')}
              onMouseLeave={() => setActiveSubmenu(null)}
              role="menuitem"
              aria-haspopup="true"
              aria-expanded={activeSubmenu === 'album'}
              tabIndex="0"
            >
              <span className="menu-icon"><FaHeart /></span>
              <span className="menu-label">Album/Favorites</span>
              <span className="menu-arrow">›</span>

              {activeSubmenu === 'album' && (
                <div className="submenu" role="menu">
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-label indent">Add to Favorites</span>
                  </div>
                  <div className="menu-item" role="menuitem" tabIndex="0">
                    <span className="menu-label indent">Manage Albums...</span>
                  </div>
                </div>
              )}
            </div>

            <div className="menu-divider"></div>

            {/* 5. EXIT */}
            <div
              className="menu-item"
              onClick={handleExit}
              onKeyDown={(e) => handleKeyDown(e, handleExit)}
              role="menuitem"
              tabIndex="0"
            >
              <span className="menu-icon"><FaSignOutAlt /></span>
              <span className="menu-label">Exit</span>
              <span className="menu-shortcut">Alt+F4</span>
            </div>

          </div>
        )}
      </section>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="video/*"
        style={{ display: 'none' }}
        onChange={handleFileInputChange}
      />
    </>
  );
}

ContextMenu.propTypes = {
  onFileUpload: PropTypes.func,
};
