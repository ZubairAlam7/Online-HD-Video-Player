import { useState, useEffect, useCallback } from 'react';
import { parseSubtitles, getCurrentCue, srtToVtt } from '../utils/subtitleParser';

// Default subtitle styles
const defaultStyles = {
  fontSize: 'medium', // small, medium, large, xlarge
  fontFamily: 'sans-serif', // sans-serif, serif, monospace
  textColor: '#ffffff',
  backgroundColor: 'rgba(0, 0, 0, 0.75)',
  textShadow: true,
  position: 'bottom', // bottom, top
};

export default function SubtitleDisplay({
  currentTime,
  subtitleTrack,
  styles = defaultStyles,
  isVisible = true,
}) {
  const [cues, setCues] = useState([]);
  const [currentCue, setCurrentCue] = useState(null);

  // Load and parse subtitle file
  useEffect(() => {
    if (!subtitleTrack?.src) {
      setCues([]);
      return;
    }

    const loadSubtitles = async () => {
      try {
        const response = await fetch(subtitleTrack.src);
        const content = await response.text();
        const parsedCues = parseSubtitles(content, subtitleTrack.src);
        setCues(parsedCues);
      } catch (error) {
        console.error('Error loading subtitles:', error);
        setCues([]);
      }
    };

    // Handle blob URLs (uploaded files)
    if (subtitleTrack.content) {
      const parsedCues = parseSubtitles(subtitleTrack.content, subtitleTrack.label);
      setCues(parsedCues);
    } else {
      loadSubtitles();
    }
  }, [subtitleTrack]);

  // Update current cue based on time
  useEffect(() => {
    const cue = getCurrentCue(cues, currentTime);
    setCurrentCue(cue || null);
  }, [cues, currentTime]);

  if (!isVisible || !currentCue) return null;

  // Calculate font size
  const fontSizeMap = {
    small: '14px',
    medium: '18px',
    large: '24px',
    xlarge: '32px',
  };

  const subtitleStyle = {
    fontSize: fontSizeMap[styles.fontSize] || '18px',
    fontFamily: styles.fontFamily || 'sans-serif',
    color: styles.textColor || '#ffffff',
    backgroundColor: styles.backgroundColor || 'rgba(0, 0, 0, 0.75)',
    textShadow: styles.textShadow ? '2px 2px 4px rgba(0, 0, 0, 0.8)' : 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    maxWidth: '80%',
    textAlign: 'center',
    lineHeight: '1.4',
    whiteSpace: 'pre-wrap',
  };

  const containerStyle = {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 100,
    pointerEvents: 'none',
    ...(styles.position === 'top' ? { top: '10%' } : { bottom: '80px' }),
  };

  return (
    <div className="subtitle-container" style={containerStyle}>
      <div className="subtitle-text" style={subtitleStyle}>
        {currentCue.text}
      </div>
    </div>
  );
}

// Subtitle Settings Panel Component
export function SubtitleSettings({ styles, onStyleChange, onClose }) {
  const [localStyles, setLocalStyles] = useState(styles);

  const handleChange = (key, value) => {
    const newStyles = { ...localStyles, [key]: value };
    setLocalStyles(newStyles);
    onStyleChange(newStyles);
  };

  return (
    <div className="subtitle-settings-panel" onClick={(e) => e.stopPropagation()}>
      <div className="settings-header">
        <h4>Subtitle Settings</h4>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      
      <div className="settings-content">
        {/* Font Size */}
        <div className="setting-row">
          <label>Font Size</label>
          <select
            value={localStyles.fontSize}
            onChange={(e) => handleChange('fontSize', e.target.value)}
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
            <option value="xlarge">Extra Large</option>
          </select>
        </div>

        {/* Font Family */}
        <div className="setting-row">
          <label>Font</label>
          <select
            value={localStyles.fontFamily}
            onChange={(e) => handleChange('fontFamily', e.target.value)}
          >
            <option value="sans-serif">Sans Serif</option>
            <option value="serif">Serif</option>
            <option value="monospace">Monospace</option>
            <option value="Arial, sans-serif">Arial</option>
            <option value="'Times New Roman', serif">Times New Roman</option>
          </select>
        </div>

        {/* Text Color */}
        <div className="setting-row">
          <label>Text Color</label>
          <div className="color-options">
            {['#ffffff', '#ffff00', '#00ff00', '#00ffff', '#ff00ff'].map(color => (
              <button
                key={color}
                className={`color-btn ${localStyles.textColor === color ? 'active' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => handleChange('textColor', color)}
              />
            ))}
          </div>
        </div>

        {/* Background */}
        <div className="setting-row">
          <label>Background</label>
          <select
            value={localStyles.backgroundColor}
            onChange={(e) => handleChange('backgroundColor', e.target.value)}
          >
            <option value="rgba(0, 0, 0, 0.75)">Dark</option>
            <option value="rgba(0, 0, 0, 0.5)">Semi-transparent</option>
            <option value="rgba(0, 0, 0, 0.25)">Light</option>
            <option value="transparent">None</option>
          </select>
        </div>

        {/* Text Shadow */}
        <div className="setting-row">
          <label>Text Shadow</label>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={localStyles.textShadow}
              onChange={(e) => handleChange('textShadow', e.target.checked)}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>

        {/* Position */}
        <div className="setting-row">
          <label>Position</label>
          <select
            value={localStyles.position}
            onChange={(e) => handleChange('position', e.target.value)}
          >
            <option value="bottom">Bottom</option>
            <option value="top">Top</option>
          </select>
        </div>
      </div>

      <style>{`
        .subtitle-settings-panel {
          position: absolute;
          bottom: 100%;
          right: 0;
          margin-bottom: 8px;
          background: rgba(28, 28, 28, 0.95);
          border-radius: 8px;
          padding: 16px;
          min-width: 280px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
          z-index: 1000;
        }

        .settings-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .settings-header h4 {
          margin: 0;
          font-size: 16px;
          font-weight: 600;
          color: white;
        }

        .close-btn {
          background: none;
          border: none;
          color: white;
          font-size: 24px;
          cursor: pointer;
          padding: 0;
          line-height: 1;
          opacity: 0.7;
        }

        .close-btn:hover {
          opacity: 1;
        }

        .settings-content {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .setting-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }

        .setting-row label {
          color: rgba(255, 255, 255, 0.8);
          font-size: 14px;
          flex-shrink: 0;
        }

        .setting-row select {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 4px;
          color: white;
          padding: 6px 10px;
          font-size: 13px;
          cursor: pointer;
          min-width: 140px;
        }

        .setting-row select:focus {
          outline: none;
          border-color: #3b82f6;
        }

        .color-options {
          display: flex;
          gap: 6px;
        }

        .color-btn {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 2px solid transparent;
          cursor: pointer;
          transition: all 0.2s;
        }

        .color-btn:hover {
          transform: scale(1.1);
        }

        .color-btn.active {
          border-color: #3b82f6;
          box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
        }

        .toggle-switch {
          position: relative;
          display: inline-block;
          width: 44px;
          height: 24px;
        }

        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(255, 255, 255, 0.2);
          transition: 0.3s;
          border-radius: 24px;
        }

        .toggle-slider:before {
          position: absolute;
          content: "";
          height: 18px;
          width: 18px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: 0.3s;
          border-radius: 50%;
        }

        .toggle-switch input:checked + .toggle-slider {
          background-color: #3b82f6;
        }

        .toggle-switch input:checked + .toggle-slider:before {
          transform: translateX(20px);
        }

        .light-mode .subtitle-settings-panel {
          background: rgba(255, 255, 255, 0.98);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        }

        .light-mode .settings-header h4 {
          color: #1c1c1c;
        }

        .light-mode .close-btn {
          color: #1c1c1c;
        }

        .light-mode .setting-row label {
          color: rgba(0, 0, 0, 0.8);
        }

        .light-mode .setting-row select {
          background: rgba(0, 0, 0, 0.05);
          border-color: rgba(0, 0, 0, 0.1);
          color: #1c1c1c;
        }
      `}</style>
    </div>
  );
}
