import { useState } from 'react';
import PropTypes from 'prop-types';
import { FaTimes, FaYoutube, FaLink, FaPlus, FaCheck } from 'react-icons/fa';
import { MdVideoLibrary } from 'react-icons/md';
import { isValidYouTubeUrl, parseYouTubeUrl } from '../utils/youtubeParser';

import './AddVideoModal.css';

export default function AddVideoModal({ isOpen, onClose, onAddVideo }) {
  const [activeTab, setActiveTab] = useState('youtube'); // 'youtube' or 'url'
  const [inputValue, setInputValue] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState(null);
  const [error, setError] = useState('');

  const handleInputChange = async (e) => {
    const value = e.target.value;
    setInputValue(value);
    setError('');
    setValidationResult(null);

    if (!value.trim()) return;

    if (activeTab === 'youtube') {
      setIsValidating(true);

      // Validate YouTube URL
      if (isValidYouTubeUrl(value)) {
        const parsed = parseYouTubeUrl(value);
        if (parsed) {
          setValidationResult({
            valid: true,
            thumbnail: parsed.thumbnail,
            videoId: parsed.id,
          });
        }
      } else {
        setError('Invalid YouTube URL');
      }

      setIsValidating(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!inputValue.trim()) {
      setError('Please enter a URL');
      return;
    }

    try {
      if (activeTab === 'youtube') {
        if (!isValidYouTubeUrl(inputValue)) {
          setError('Invalid YouTube URL');
          return;
        }

        const parsed = parseYouTubeUrl(inputValue);
        if (!parsed) {
          setError('Could not parse YouTube URL');
          return;
        }

        const video = {
          id: `yt-${parsed.id}-${Date.now()}`,
          title: `YouTube Video - ${parsed.id}`,
          youtubeId: parsed.id,
          sources: [
            {
              label: 'YouTube',
              src: parsed.embedUrl,
              type: 'youtube',
            },
          ],
          poster: parsed.thumbnail,
          captions: [],
          isYouTube: true,
        };

        onAddVideo(video);
        handleClose();
      } else {
        // Direct URL
        const video = {
          id: `url-${Date.now()}`,
          title: inputValue.split('/').pop() || 'Video',
          sources: [
            {
              label: 'Direct',
              src: inputValue,
            },
          ],
          poster: '',
          captions: [],
        };

        onAddVideo(video);
        handleClose();
      }
    } catch (err) {
      setError('Failed to add video. Please try again.');
      console.error(err);
    }
  };

  const handleClose = () => {
    setInputValue('');
    setError('');
    setValidationResult(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <button
        type="button"
        className="modal-backdrop"
        onClick={handleClose}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            handleClose();
          }
        }}
        aria-label="Close modal"
      />
      <div className="add-video-modal">
        <div className="modal-header">
          <h2 className="modal-title">
            <MdVideoLibrary /> Add Video
          </h2>
          <button className="modal-close" onClick={handleClose} aria-label="Close">
            <FaTimes />
          </button>
        </div>

        <div className="modal-tabs">
          <button
            className={`tab-button ${activeTab === 'youtube' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('youtube');
              setInputValue('');
              setError('');
              setValidationResult(null);
            }}
          >
            <FaYoutube /> YouTube
          </button>
          <button
            className={`tab-button ${activeTab === 'url' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('url');
              setInputValue('');
              setError('');
              setValidationResult(null);
            }}
          >
            <FaLink /> Direct URL
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="video-url" className="form-label">
              {activeTab === 'youtube' ? 'YouTube URL' : 'Video URL'}
            </label>
            <div className="input-wrapper">
              <input
                id="video-url"
                type="text"
                className={`form-input ${error ? 'error' : ''} ${validationResult?.valid ? 'valid' : ''}`}
                placeholder={
                  activeTab === 'youtube'
                    ? 'https://www.youtube.com/watch?v=...'
                    : 'https://example.com/video.mp4'
                }
                value={inputValue}
                onChange={handleInputChange}
                autoFocus
              />
              {isValidating && (
                <div className="input-icon validating">
                  <div className="spinner" />
                </div>
              )}
              {validationResult?.valid && (
                <div className="input-icon valid">
                  <FaCheck />
                </div>
              )}
            </div>
            {error && <div className="form-error">{error}</div>}

            {activeTab === 'youtube' && (
              <div className="form-hint">
                Supported formats: youtube.com/watch?v=..., youtu.be/..., youtube.com/shorts/...
              </div>
            )}
          </div>

          {validationResult?.valid && validationResult.thumbnail && (
            <div className="video-preview">
              <img
                src={validationResult.thumbnail}
                alt="Video thumbnail"
                className="preview-thumbnail"
              />
              <div className="preview-info">
                <FaYoutube className="youtube-icon" />
                <span>Video ID: {validationResult.videoId}</span>
              </div>
            </div>
          )}

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={handleClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!inputValue.trim() || !!error}
            >
              <FaPlus /> Add to Playlist
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

AddVideoModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onAddVideo: PropTypes.func.isRequired,
};
