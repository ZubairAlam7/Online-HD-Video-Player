import React, { useCallback, useRef } from "react";
import PropTypes from "prop-types";
import {
  FaPlay,
  FaPause,
  FaVolumeUp,
  FaVolumeMute,
  FaVolumeDown,
  FaExpand,
  FaRedo,
  FaStepForward,
  FaStepBackward,
  FaPlus,
  FaClosedCaptioning,
  FaCog,
} from "react-icons/fa";
import { IoMdShare } from "react-icons/io";
import { SubtitleSettings } from './SubtitleDisplay';
import { getLanguageName } from '../utils/subtitleParser';

export default function CustomControls({
  isPlaying,
  togglePlay,
  currentTime,
  duration,
  buffered,
  seekTo,
  volume,
  setVolume,
  isMuted,
  toggleMute,
  speed,
  setSpeed,
  qualityIndex,
  changeQuality,
  sources,
  toggleFullscreen,
  togglePiP,
  loop,
  setLoop,
  onSkip,
  skipTime = 10,
  onShare,
  onChangeSkip,
  isDraggingProgress,
  setIsDraggingProgress,
  previewTime,
  setPreviewTime,
  onFileUpload,
  onAddVideoClick,
  subtitles = [],
  subtitlesEnabled = false,
  currentSubtitleIndex = -1,
  onSubtitleChange,
  onSubtitleUpload,
  subtitleStyles,
  onSubtitleStyleChange,
  showSubtitleSettings,
  setShowSubtitleSettings,
  isYouTube = false,
  onSettingsClick,
}) {
  const subtitleInputRef = useRef(null);

  // Format time helper
  const formatTime = (time) => {
    if (!time || Number.isNaN(time) || time < 0) return "0:00";
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Progress bar handlers
  const handleProgressStart = useCallback((e) => {
    setIsDraggingProgress(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = ((e.clientX - rect.left) / rect.width) * 100;
    const time = (pos / 100) * duration;
    setPreviewTime(time);
    seekTo(pos / 100);
  }, [duration, seekTo, setIsDraggingProgress, setPreviewTime]);

  const handleProgressMove = useCallback((e) => {
    if (!duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const time = (pos / 100) * duration;

    if (isDraggingProgress) {
      setPreviewTime(time);
      seekTo(pos / 100);
    }
  }, [duration, isDraggingProgress, seekTo, setPreviewTime]);

  const handleProgressEnd = useCallback(() => {
    setIsDraggingProgress(false);
    setPreviewTime(null);
  }, [setIsDraggingProgress, setPreviewTime]);

  // Touch handlers for mobile
  const handleTouchStart = useCallback((e) => {
    setIsDraggingProgress(true);
    const touch = e.touches[0];
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = ((touch.clientX - rect.left) / rect.width) * 100;
    const time = (pos / 100) * duration;
    setPreviewTime(time);
    seekTo(pos / 100);
  }, [duration, seekTo, setIsDraggingProgress, setPreviewTime]);

  const handleTouchMove = useCallback((e) => {
    if (!isDraggingProgress || !duration) return;
    const touch = e.touches[0];
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = Math.max(0, Math.min(100, ((touch.clientX - rect.left) / rect.width) * 100));
    const time = (pos / 100) * duration;
    setPreviewTime(time);
    seekTo(pos / 100);
  }, [duration, isDraggingProgress, seekTo, setPreviewTime]);

  const handleTouchEnd = useCallback(() => {
    setIsDraggingProgress(false);
    setPreviewTime(null);
  }, [setIsDraggingProgress, setPreviewTime]);

  // Skip handler
  const skip = useCallback((seconds) => {
    if (!duration) return;
    const newTime = Math.max(0, Math.min(duration, currentTime + seconds));
    if (typeof onSkip === 'function') {
      onSkip(seconds);
    }
    seekTo(newTime / duration);
  }, [duration, currentTime, onSkip, seekTo]);

  // Volume icon
  const getVolumeIcon = () => {
    if (isMuted || volume === 0) return <FaVolumeMute />;
    if (volume < 0.5) return <FaVolumeDown />;
    return <FaVolumeUp />;
  };

  // Keyboard handler for progress bar
  const handleProgressKeyDown = useCallback((e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      skip(10);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      skip(-10);
    }
  }, [skip]);

  const progressPercent = duration ? (currentTime / duration) * 100 : 0;
  const bufferedPercent = duration ? (buffered / duration) * 100 : 0;

  return (
    <div className="custom-controls">
      {/* Progress Bar */}
      <div className="d-flex align-items-center mb-2 gap-2">
        <span className="time-text">{formatTime(currentTime)}</span>

        <div
          className={`progress-container flex-grow-1 ${isDraggingProgress ? 'dragging' : ''}`}
        >
          {/* Progress track */}
          <div className="progress-bar-track">
            {/* Buffered indicator */}
            <div
              className="progress-bar-buffer"
              style={{ width: `${bufferedPercent}%` }}
            />
            {/* Watched progress */}
            <div
              className="progress-bar-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Preview time tooltip */}
          {(isDraggingProgress && previewTime !== null) && (
            <div
              className="preview-time"
              style={{ left: `${(previewTime / duration) * 100}%` }}
            >
              {formatTime(previewTime)}
            </div>
          )}

          {/* Hidden range input for accessibility and interaction */}
          <input
            type="range"
            className="form-range"
            min="0"
            max="100"
            value={progressPercent}
            onChange={(e) => {
              const value = Number.parseFloat(e.target.value);
              seekTo(value / 100);
            }}
            onMouseDown={handleProgressStart}
            onMouseMove={handleProgressMove}
            onMouseUp={handleProgressEnd}
            onMouseLeave={handleProgressEnd}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onKeyDown={handleProgressKeyDown}
            aria-label="Video progress"
          />
        </div>

        <span className="time-text">{formatTime(duration)}</span>
      </div>

      {/* Control Buttons */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
        {/* Left Controls */}
        <div className="d-flex align-items-center gap-1">
          {/* Skip Backward */}
          <button
            type="button"
            className="control-btn"
            onClick={() => skip(-skipTime)}
            title={`Rewind ${skipTime} seconds`}
            aria-label={`Rewind ${skipTime} seconds`}
          >
            <FaStepBackward />
          </button>

          {/* Play/Pause */}
          <button
            type="button"
            className="control-btn"
            onClick={togglePlay}
            title={isPlaying ? "Pause (Space)" : "Play (Space)"}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          {/* Skip Forward */}
          <button
            type="button"
            className="control-btn"
            onClick={() => skip(skipTime)}
            title={`Forward ${skipTime} seconds`}
            aria-label={`Forward ${skipTime} seconds`}
          >
            <FaStepForward />
          </button>

          {/* Volume */}
          <button
            type="button"
            className="control-btn d-none d-md-inline-flex"
            onClick={toggleMute}
            title={isMuted ? "Unmute (M)" : "Mute (M)"}
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {getVolumeIcon()}
          </button>

          <input
            type="range"
            className="volume-slider d-none d-lg-inline-block"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(Number.parseFloat(e.target.value))}
            aria-label="Volume"
            style={{
              background: `linear-gradient(to right, #3b82f6 ${volume * 100}%, rgba(255, 255, 255, 0.2) ${volume * 100}%)`
            }}
          />

          {/* Loop */}
          <button
            type="button"
            className={`control-btn d-none d-sm-inline-flex ${loop ? "active-btn" : ""}`}
            onClick={() => setLoop(!loop)}
            title="Loop"
            aria-label="Toggle loop"
          >
            <FaRedo />
          </button>
        </div>

        {/* Right Controls */}
        <div className="d-flex align-items-center gap-1">
          {/* Skip Amount */}
          <select
            className="custom-select d-none d-md-inline-block"
            value={skipTime}
            onChange={(e) => {
              const v = Number.parseInt(e.target.value, 10);
              if (typeof onChangeSkip === 'function') onChangeSkip(v);
            }}
            title="Skip duration"
            aria-label="Skip duration"
          >
            <option value={5}>5s</option>
            <option value={10}>10s</option>
            <option value={15}>15s</option>
            <option value={30}>30s</option>
          </select>

          {/* Playback Speed */}
          <select
            id="speed-select"
            className="custom-select d-none d-sm-inline-block"
            value={speed}
            onChange={(e) => setSpeed(Number.parseFloat(e.target.value))}
            title="Playback speed"
            aria-label="Playback speed"
          >
            <option value={0.25}>0.25x</option>
            <option value={0.5}>0.5x</option>
            <option value={0.75}>0.75x</option>
            <option value={1}>Normal</option>
            <option value={1.25}>1.25x</option>
            <option value={1.5}>1.5x</option>
            <option value={1.75}>1.75x</option>
            <option value={2}>2x</option>
          </select>

          {/* Quality */}
          <select
            id="quality-select"
            className="custom-select d-none d-sm-inline-block"
            value={qualityIndex}
            onChange={(e) => changeQuality(Number.parseInt(e.target.value, 10))}
            title="Video quality"
            aria-label="Video quality"
          >
            {sources.map((s) => (
              <option key={s.label || s.src} value={sources.indexOf(s)}>
                {s.label}
              </option>
            ))}
          </select>

          {/* Subtitles/Captions */}
          {!isYouTube && (
            <div className="subtitle-controls d-none d-sm-inline-flex" style={{ position: 'relative' }}>
              {/* Subtitle Track Selector */}
              <select
                className="custom-select"
                value={currentSubtitleIndex}
                onChange={(e) => onSubtitleChange?.(Number.parseInt(e.target.value, 10))}
                title="Subtitles"
                aria-label="Subtitle track"
              >
                <option value={-1}>CC Off</option>
                {subtitles.map((sub) => (
                  <option key={sub.label || sub.srclang || sub.src} value={subtitles.indexOf(sub)}>
                    {sub.label || getLanguageName(sub.srclang)}
                  </option>
                ))}
              </select>

              {/* Upload Subtitle Button */}
              <button
                type="button"
                className="control-btn"
                onClick={() => subtitleInputRef.current?.click()}
                title="Upload subtitle file (SRT/VTT)"
                aria-label="Upload subtitles"
              >
                <FaClosedCaptioning />
              </button>
              <input
                ref={subtitleInputRef}
                type="file"
                accept=".srt,.vtt"
                onChange={onSubtitleUpload}
                style={{ display: 'none' }}
              />

              {/* Subtitle Settings Button */}
              {subtitlesEnabled && (
                <button
                  type="button"
                  className={`control-btn ${showSubtitleSettings ? 'active-btn' : ''}`}
                  onClick={() => setShowSubtitleSettings?.(!showSubtitleSettings)}
                  title="Subtitle settings"
                  aria-label="Subtitle settings"
                >
                  <FaCog />
                </button>
              )}

              {/* Subtitle Settings Panel */}
              {showSubtitleSettings && subtitleStyles && (
                <SubtitleSettings
                  styles={subtitleStyles}
                  onStyleChange={onSubtitleStyleChange}
                  onClose={() => setShowSubtitleSettings?.(false)}
                />
              )}
            </div>
          )}

          {/* Share */}
          <button
            type="button"
            className="control-btn d-none d-sm-inline-flex"
            onClick={() => {
              if (typeof onShare === 'function') onShare();
            }}
            title="Share"
            aria-label="Share video"
          >
            <IoMdShare />
          </button>

          {/* Add Video (YouTube/URL) */}
          <button
            type="button"
            className="control-btn"
            onClick={() => {
              if (typeof onAddVideoClick === 'function') onAddVideoClick();
            }}
            title="Add Video/URL"
            aria-label="Add video source"
          >
            <FaPlus />
          </button>

          {/* Fullscreen */}
          <button
            type="button"
            className="control-btn"
            onClick={toggleFullscreen}
            title="Fullscreen (F)"
            aria-label="Toggle fullscreen"
          >
            <FaExpand />
          </button>
        </div>
      </div>
    </div>
  );
}

CustomControls.propTypes = {
  isPlaying: PropTypes.bool,
  togglePlay: PropTypes.func,
  currentTime: PropTypes.number,
  duration: PropTypes.number,
  buffered: PropTypes.number,
  seekTo: PropTypes.func,
  volume: PropTypes.number,
  setVolume: PropTypes.func,
  isMuted: PropTypes.bool,
  toggleMute: PropTypes.func,
  speed: PropTypes.number,
  setSpeed: PropTypes.func,
  qualityIndex: PropTypes.number,
  changeQuality: PropTypes.func,
  sources: PropTypes.array,
  toggleFullscreen: PropTypes.func,
  togglePiP: PropTypes.func,
  loop: PropTypes.bool,
  setLoop: PropTypes.func,
  onSkip: PropTypes.func,
  skipTime: PropTypes.number,
  onShare: PropTypes.func,
  onChangeSkip: PropTypes.func,
  isDraggingProgress: PropTypes.bool,
  setIsDraggingProgress: PropTypes.func,
  previewTime: PropTypes.number,
  setPreviewTime: PropTypes.func,
  onFileUpload: PropTypes.func,
  onAddVideoClick: PropTypes.func,
  subtitles: PropTypes.array,
  subtitlesEnabled: PropTypes.bool,
  currentSubtitleIndex: PropTypes.number,
  onSubtitleChange: PropTypes.func,
  onSubtitleUpload: PropTypes.func,
  subtitleStyles: PropTypes.object,
  onSubtitleStyleChange: PropTypes.func,
  showSubtitleSettings: PropTypes.bool,
  setShowSubtitleSettings: PropTypes.func,
  isYouTube: PropTypes.bool,
  onSettingsClick: PropTypes.func,
};
