import React, { useState, useRef } from "react";
import PropTypes from 'prop-types';
import { FaVideo, FaYoutube, FaPlus, FaFileVideo } from "react-icons/fa";
import { VscChromeClose, VscChromeMaximize, VscChromeMinimize } from "react-icons/vsc";
import './Playlist.css';

export default function Playlist({ playlist, currentIndex, setCurrentIndex, onRemoveVideo, setPlaylist }) {
  // UI States
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);

  // Tab Management
  const [tabs, setTabs] = useState([
    { id: 'Default', label: 'Default', type: 'playlist' },
    { id: 'This PC', label: 'This PC', type: 'local', path: null, files: [] }
  ]);
  const [activeTabId, setActiveTabId] = useState('Default');

  const fileInputRef = useRef(null);

  // Helper to format time
  const formatDuration = (seconds) => {
    if (!seconds) return "00:00:00";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Enhanced Video/Audio File Support
  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);

    // Video and Audio Extensions
    const mediaExtensions = [
      // Video
      '.mp4', '.mkv', '.avi', '.mov', '.wmv', '.flv', '.webm',
      '.m4v', '.3gp', '.ts', '.mts', '.m2ts', '.vob', '.divx', '.f4v',
      // Audio
      '.mp3', '.wav', '.flac', '.aac', '.ogg', '.wma', '.m4a'
    ];

    const mediaFiles = files.filter(file => {
      const lowerName = file.name.toLowerCase();
      return mediaExtensions.some(ext => lowerName.endsWith(ext));
    });

    const newLocalFiles = mediaFiles.map(file => ({
      id: `local-${Date.now()}-${file.name}`,
      title: file.name,
      sources: [{ label: "Local", src: URL.createObjectURL(file) }],
      poster: "",
      captions: [],
      duration: 0,
      isAudio: file.name.toLowerCase().match(/\.(mp3|wav|flac|aac|ogg|wma|m4a)$/)
    }));

    // Update the 'This PC' tab or current active local tab
    setTabs(prev => prev.map(tab => {
      if (tab.id === activeTabId && tab.type === 'local') {
        return {
          ...tab,
          files: [...(tab.files || []), ...newLocalFiles],
          path: 'My Media Files'
        };
      }
      return tab;
    }));
  };

  const handleLocalFileClick = (file, index) => {
    // When playing a local file, we might want to temporarily replace the main playlist 
    // or just play it. For PotPlayer behavior, usually double clicking plays it.
    // We will update the main playlist to be this local list and play the index.
    if (setPlaylist) {
      // Find the tab data to get all files
      const currentTab = tabs.find(t => t.id === activeTabId);
      if (currentTab?.files) {
        setPlaylist(currentTab.files);
        // Defer selection slightly to allow playlist state update
        setTimeout(() => setCurrentIndex(index), 0);
      }
    }
  };

  const addNewTab = () => {
    const newId = `Playlist ${tabs.length + 1}`;
    setTabs([...tabs, { id: newId, label: newId, type: 'playlist', custom: true, items: [] }]);
    setActiveTabId(newId);
  };

  const closeTab = (e, tabId) => {
    e.stopPropagation();
    if (tabs.length <= 1) return; // Don't close last tab

    const newTabs = tabs.filter(t => t.id !== tabId);
    setTabs(newTabs);

    if (activeTabId === tabId) {
      setActiveTabId(newTabs[0].id);
    }
  };

  // Determine current items to display
  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];
  const displayItems = activeTab.type === 'local' ? activeTab.files : playlist;

  return (
    <div className={`potplayer-playlist ${isMinimized ? 'minimized' : ''} ${isMaximized ? 'maximized' : ''}`}>
      {/* Top Header */}
      <div
        className="playlist-window-header"
        onDoubleClick={() => setIsMaximized(!isMaximized)}
        role="button"
        tabIndex={0}
        aria-label="Playlist Window Header"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            setIsMaximized(!isMaximized);
          }
        }}
      >
        <div className="header-left">
          <span className="header-title">Playlist</span>
        </div>
        <div className="header-controls">
          <button
            className="win-btn min"
            title="Minimize"
            onClick={(e) => {
              e.stopPropagation();
              setIsMinimized(!isMinimized);
              if (isMaximized) setIsMaximized(false);
            }}
          >
            <VscChromeMinimize />
          </button>
          <button
            className={`win-btn max ${isMaximized ? 'active' : ''}`}
            title="Maximize"
            onClick={(e) => {
              e.stopPropagation();
              setIsMaximized(!isMaximized);
              if (isMinimized) setIsMinimized(false);
            }}
          >
            <VscChromeMaximize />
          </button>
          <button className="win-btn close" title="Close" onClick={(e) => e.stopPropagation()}><VscChromeClose /></button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Tabs */}
          <div className="playlist-tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTabId === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.label}
                {tab.custom && (
                  <button
                    className="tab-close"
                    onClick={(e) => closeTab(e, tab.id)}
                    aria-label="Close tab"
                    style={{ background: 'transparent', border: 'none', padding: 0, marginLeft: 6, display: 'flex' }}
                  >
                    <VscChromeClose size={10} />
                  </button>
                )}
              </button>
            ))}
            <button className="tab-btn add-tab" onClick={addNewTab} title="New Playlist">
              <FaPlus />
            </button>
          </div>

          {/* Content Area */}
          {activeTab.type === 'local' && (!activeTab.files || activeTab.files.length === 0) ? (
            <div className="playlist-empty-state">
              <input
                type="file"
                ref={fileInputRef}
                multiple
                accept="video/*,audio/*,.mp4,.mkv,.avi,.mov,.webm,.mp3,.wav,.flac,.aac,.ogg"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
              <button
                className="browse-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <FaFileVideo /> Browse Files
              </button>
              <p>Select video or audio files to play</p>
              <small style={{ opacity: 0.5 }}>(MP4, MKV, AVI, MP3, WAV, etc.)</small>
            </div>
          ) : (
            <div className="playlist-content">
              {activeTab.type === 'local' && (
                <div className="local-header">
                  <span className="folder-path" title={activeTab.path}>{activeTab.path}</span>
                  <button
                    className="browse-btn-small"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Change
                  </button>
                  {/* Keep input rendered but hidden */}
                  <input
                    type="file"
                    ref={fileInputRef}
                    multiple
                    accept="video/*,audio/*,.mp4,.mkv,.avi,.mov,.webm,.mp3,.wav,.flac,.aac,.ogg"
                    onChange={handleFileSelect}
                    style={{ display: 'none' }}
                  />
                </div>
              )}

              {displayItems?.map((item, idx) => {
                const isYouTube = item.isYouTube || item.youtubeId;
                // Highlight logic
                const isPlaying = activeTab.id === 'Default' && idx === currentIndex; // Simplified coupling

                return (
                  <button
                    type="button"
                    key={item.id || idx}
                    className={`playlist-item ${isPlaying ? 'playing' : ''}`}
                    onClick={() => {
                      if (activeTab.type === 'local') {
                        handleLocalFileClick(item, idx);
                      } else {
                        setCurrentIndex(idx);
                      }
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      if (onRemoveVideo && activeTab.id === 'Default') {
                        onRemoveVideo(idx);
                      }
                    }}
                    title={item.title}
                  >
                    <div className="item-left">
                      <span className="item-index">{idx + 1}.</span>
                      <span className="item-icon">
                        {isYouTube ? <FaYoutube /> : <FaVideo />}
                      </span>
                      <span className="item-title">{item.title}</span>
                    </div>
                    <div className="item-right">
                      <span className="item-duration">{formatDuration(item.duration)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}

Playlist.propTypes = {
  playlist: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    title: PropTypes.string,
    duration: PropTypes.number,
    isYouTube: PropTypes.bool,
    youtubeId: PropTypes.string,
  })).isRequired,
  currentIndex: PropTypes.number.isRequired,
  setCurrentIndex: PropTypes.func.isRequired,
  onRemoveVideo: PropTypes.func,
  setPlaylist: PropTypes.func,
};
