import { useRef, useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import Hls from "hls.js";
import { FaSun, FaMoon, FaPlay, FaPause, FaCog, FaExpand, FaForward } from "react-icons/fa";
import { UserButton } from "@clerk/clerk-react";
import { useTheme } from "../context/ThemeContext";
import CustomControls from "./CustomControls";
import { useVideoPlayerKeyboard } from '../hooks/useVideoPlayerKeyboard';
import Playlist from "./Playlist";
import PlaybackToast from './PlaybackToast';
import SkipIndicator from './SkipIndicator';
import AddVideoModal from './AddVideoModal';
import ShareModal from './ShareModal';
import YouTubePlayer from './YouTubePlayer';
import SubtitleDisplay from './SubtitleDisplay';
import ContextMenu from './ContextMenu';
import SettingsPanelModal from './SettingsPanelModal';
import './VideoPlayer.css';

// Overlay Menu Component
const OverlayMenu = ({ onSettingClick, onSpeedClick, onFullscreenClick, isPlaying, togglePlay }) => (
  <div className="overlay-menu">
    <button type="button" className="overlay-option" onClick={togglePlay}>
      <span className="overlay-icon">{isPlaying ? <FaPause /> : <FaPlay />}</span>{isPlaying ? "Pause" : "Play"}
    </button>
    <button type="button" className="overlay-option" onClick={onSpeedClick}>
      <span className="overlay-icon"><FaForward /></span>Speed
    </button>
    <button type="button" className="overlay-option" onClick={onSettingClick}>
      <span className="overlay-icon"><FaCog /></span>Quality
    </button>
    <button type="button" className="overlay-option" onClick={onFullscreenClick}>
      <span className="overlay-icon"><FaExpand /></span>Fullscreen
    </button>
  </div>
);

OverlayMenu.propTypes = {
  onSettingClick: PropTypes.func.isRequired,
  onSpeedClick: PropTypes.func.isRequired,
  onFullscreenClick: PropTypes.func.isRequired,
  isPlaying: PropTypes.bool.isRequired,
  togglePlay: PropTypes.func.isRequired,
};

export default function VideoPlayer() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  // Playlist state
  const [playlist, setPlaylist] = useState([
    {
      id: 1,
      title: "Big Buck Bunny (HLS)",
      sources: [
        { label: "Auto", src: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" },
        { label: "MP4 720p", src: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
      ],
      poster: "https://peach.blender.org/wp-content/uploads/title_anouncement.jpg?x11217",
      captions: [],
    },
  ]);

  // Refs
  const videoRef = useRef(null);
  const youtubePlayerRef = useRef(null);
  const videoWrapperRef = useRef(null);
  const toastTimerRef = useRef(null);

  // Video state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [qualityIndex, setQualityIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);

  // Control state
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [loop, setLoop] = useState(false);
  const [skipAmount, setSkipAmount] = useState(10);

  // UI state
  const [showOverlay, setShowOverlay] = useState(false);
  const [toast, setToast] = useState(null);
  const [isDraggingProgress, setIsDraggingProgress] = useState(false);
  const [previewTime, setPreviewTime] = useState(0);
  const [skipIndicator, setSkipIndicator] = useState({ visible: false, seconds: 0, direction: 'forward' });
  const [showAddVideoModal, setShowAddVideoModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showSettingsPanel, setShowSettingsPanel] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Settings panel state
  const [frameSize, setFrameSize] = useState({ scale: 1 });
  const [aspectRatio, setAspectRatio] = useState({ mode: 'default' });
  const [windowSize, setWindowSize] = useState({ preset: 'medium' });
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('videoPlayerFavorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Subtitle state
  const [subtitlesEnabled, setSubtitlesEnabled] = useState(false);
  const [currentSubtitleTrack, setCurrentSubtitleTrack] = useState(null);
  const [subtitleStyles, setSubtitleStyles] = useState({
    fontSize: 'medium',
    fontFamily: 'sans-serif',
    textColor: '#ffffff',
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    textShadow: true,
    position: 'bottom',
  });
  const [showSubtitleSettings, setShowSubtitleSettings] = useState(false);

  const currentItem = playlist[currentIndex];
  const currentSource = currentItem.sources[qualityIndex];
  const isYouTube = currentItem.isYouTube || currentItem.youtubeId;

  // Toast feedback
  const showToast = useCallback((type, value = 0) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ type, value });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 900);
  }, []);

  // Play/Pause toggle
  const togglePlay = useCallback(() => {
    if (isYouTube) {
      const player = youtubePlayerRef.current;
      if (!player) return;

      const state = player.getPlayerState();
      // YouTube player states: -1 (unstarted), 0 (ended), 1 (playing), 2 (paused), 3 (buffering), 5 (cued)
      if (state === 1) {
        player.pause();
        setIsPlaying(false);
        showToast('pause');
      } else {
        player.play();
        setIsPlaying(true);
        showToast('play');
      }
    } else {
      const video = videoRef.current;
      if (!video) return;

      if (video.paused) {
        video.play().then(() => {
          setIsPlaying(true);
          showToast('play');
        }).catch(error => {
          console.error('Error playing video:', error);
        });
      } else {
        video.pause();
        setIsPlaying(false);
        showToast('pause');
      }
    }
  }, [isYouTube, showToast]);

  // Seek functionality
  const seekTo = useCallback((percentage) => {
    if (!duration) return;

    const val = percentage > 1 ? percentage / 100 : percentage;
    const newTime = Math.max(0, Math.min(duration, val * duration));

    if (isDraggingProgress) {
      setPreviewTime(newTime);
      return;
    }

    if (isYouTube) {
      const player = youtubePlayerRef.current;
      if (player) {
        player.seekTo(newTime);
      }
    } else {
      const video = videoRef.current;
      if (video) {
        video.currentTime = newTime;

        if (isPlaying && video.paused) {
          video.play().catch(() => { });
        }
      }
    }
  }, [duration, isDraggingProgress, isPlaying, isYouTube]);

  // Fullscreen toggle
  const toggleFullscreen = useCallback(() => {
    if (!videoWrapperRef.current) return;

    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      videoWrapperRef.current.requestFullscreen();
    }
  }, []);

  // Fullscreen change detection
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  // Auto-hide cursor and controls in fullscreen
  useEffect(() => {
    if (!isFullscreen) return;

    let timeout;
    const wrapper = videoWrapperRef.current;
    if (!wrapper) return;

    const showControls = () => {
      // Show cursor and controls
      wrapper.classList.remove('hide-cursor');
      clearTimeout(timeout);

      // Only auto-hide if video is playing
      if (isPlaying) {
        timeout = setTimeout(() => {
          wrapper.classList.add('hide-cursor');
        }, 5000); // Hide after 5 seconds
      }
    };

    const handleMouseMove = () => showControls();
    const handleClick = () => showControls();
    const handleTouchStart = () => showControls();

    const handleMouseLeave = () => {
      clearTimeout(timeout);
      wrapper.classList.remove('hide-cursor');
    };

    // Add event listeners
    wrapper.addEventListener('mousemove', handleMouseMove);
    wrapper.addEventListener('click', handleClick);
    wrapper.addEventListener('touchstart', handleTouchStart);
    wrapper.addEventListener('mouseleave', handleMouseLeave);

    // Initial behavior: show controls, then hide after 5 seconds if playing
    showControls();

    return () => {
      wrapper.removeEventListener('mousemove', handleMouseMove);
      wrapper.removeEventListener('click', handleClick);
      wrapper.removeEventListener('touchstart', handleTouchStart);
      wrapper.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(timeout);
      wrapper.classList.remove('hide-cursor');
    };
  }, [isFullscreen, isPlaying]);

  // Picture-in-Picture toggle
  const togglePiP = useCallback(() => {
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture();
    } else {
      videoRef.current?.requestPictureInPicture();
    }
  }, []);

  // Share functionality
  const shareCurrent = useCallback(() => {
    setShowShareModal(true);
  }, []);

  // Add video to playlist
  const handleAddVideo = useCallback((video) => {
    setPlaylist(prev => [...prev, video]);
    showToast('play'); // Show success feedback
  }, [showToast]);

  // Remove video from playlist
  const handleRemoveVideo = useCallback((index) => {
    setPlaylist(prev => {
      const newPlaylist = prev.filter((_, i) => i !== index);

      // Adjust current index if needed
      if (index < currentIndex) {
        setCurrentIndex(currentIndex - 1);
      } else if (index === currentIndex && newPlaylist.length > 0) {
        // If removing current video, play the next one (or previous if it was the last)
        const newIndex = Math.min(currentIndex, newPlaylist.length - 1);
        setCurrentIndex(newIndex);
      } else if (newPlaylist.length === 0) {
        setCurrentIndex(0);
      }

      return newPlaylist;
    });
  }, [currentIndex]);

  // Skip function
  const skipVideo = useCallback((seconds) => {
    // Get current time directly from video element to avoid stale state
    let currentVideoTime = 0;

    if (isYouTube) {
      const player = youtubePlayerRef.current;
      if (!player) return;
      currentVideoTime = player.getCurrentTime();
      const videoDuration = player.getDuration();
      if (!videoDuration) return;

      const newTime = Math.max(0, Math.min(videoDuration, currentVideoTime + seconds));
      player.seekTo(newTime);
    } else {
      const video = videoRef.current;
      if (!video?.duration) return;
      currentVideoTime = video.currentTime;

      const newTime = Math.max(0, Math.min(video.duration, currentVideoTime + seconds));
      video.currentTime = newTime;
    }

    // Show visual feedback
    setSkipIndicator({
      visible: true,
      seconds,
      direction: seconds > 0 ? 'forward' : 'backward',
    });

    setTimeout(() => {
      setSkipIndicator({ visible: false, seconds: 0, direction: 'forward' });
    }, 800);
  }, [isYouTube, showToast]);

  // File upload handler
  const handleFileUpload = useCallback((e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      if (!file) return;
      const videoURL = URL.createObjectURL(file);
      const newVideo = {
        id: Date.now() + Math.random(),
        title: file.name,
        sources: [{ label: "Local File", src: videoURL }],
        poster: "",
        captions: [],
      };
      setPlaylist(prev => [...prev, newVideo]);
    });
  }, []);

  // Subtitle file upload handler
  const handleSubtitleUpload = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      const filename = file.name;

      // Extract language from filename (e.g., "movie.en.srt" -> "en")
      const langMatch = filename.match(/\.([a-z]{2})\.(?:srt|vtt)$/i);
      const lang = langMatch ? langMatch[1].toLowerCase() : 'en';

      // Create subtitle track
      const newTrack = {
        label: filename.replace(/\.(srt|vtt)$/i, ''),
        srclang: lang,
        content: content,
        src: URL.createObjectURL(new Blob([content], { type: 'text/plain' })),
      };

      // Add to current video's captions
      setPlaylist(prev => {
        const updated = [...prev];
        if (updated[currentIndex]) {
          updated[currentIndex] = {
            ...updated[currentIndex],
            captions: [...(updated[currentIndex].captions || []), newTrack],
          };
        }
        return updated;
      });

      // Auto-select the uploaded subtitle
      setCurrentSubtitleTrack(newTrack);
      setSubtitlesEnabled(true);
      showToast('subtitle');
    };

    // Use file.text() (SonarQube preference)
    if (file.text) {
      file.text()
        .then(text => {
          reader.onload({ target: { result: text } });
        })
        .catch(err => console.error("Error reading subtitle file:", err));
    }

    // Reset input
    e.target.value = '';
  }, [currentIndex, showToast]);

  // Change subtitle track
  const changeSubtitleTrack = useCallback((trackIndex) => {
    if (trackIndex === -1) {
      setSubtitlesEnabled(false);
      setCurrentSubtitleTrack(null);
    } else {
      const track = currentItem.captions?.[trackIndex];
      if (track) {
        setCurrentSubtitleTrack(track);
        setSubtitlesEnabled(true);
      }
    }
  }, [currentItem]);

  // HLS and source loading (skip for YouTube videos)
  useEffect(() => {
    if (isYouTube) return; // Skip for YouTube videos

    const video = videoRef.current;
    if (!video) return;

    const wasPlaying = !video.paused;
    const savedTime = video.currentTime;

    // Destroy existing HLS instance
    if (video.hls) {
      video.hls.destroy();
      video.hls = null;
    }

    // Load video source
    if (Hls.isSupported() && currentSource.src.endsWith(".m3u8")) {
      // HLS stream
      const hls = new Hls();
      hls.loadSource(currentSource.src);
      hls.attachMedia(video);
      video.hls = hls;
    } else {
      // Direct video URL (MP4, WebM, etc.)
      video.src = currentSource.src;
      video.load(); // Force load the new source
    }

    const handleLoaded = () => {
      video.currentTime = savedTime;
      if (wasPlaying) {
        video.play().catch(() => { });
      }
      video.removeEventListener('loadedmetadata', handleLoaded);
    };

    video.addEventListener('loadedmetadata', handleLoaded);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoaded);
    };
  }, [currentSource, isYouTube]);

  // YouTube player event handlers
  const handleYouTubeReady = useCallback((event) => {
    const player = youtubePlayerRef.current;
    if (player) {
      const duration = player.getDuration();
      setDuration(duration);
    }
  }, []);

  const handleYouTubeStateChange = useCallback((event) => {
    // YouTube player states: -1 (unstarted), 0 (ended), 1 (playing), 2 (paused), 3 (buffering), 5 (cued)
    const state = event.data;
    if (state === 1) {
      setIsPlaying(true);
    } else if (state === 2) {
      setIsPlaying(false);
    } else if (state === 0) {
      // Video ended
      setIsPlaying(false);
      if (loop) {
        const player = youtubePlayerRef.current;
        if (player) {
          player.seekTo(0);
          player.play();
        }
      }
    }
  }, [loop]);

  const handleYouTubeTimeUpdate = useCallback(({ currentTime, duration }) => {
    setCurrentTime(currentTime);
    setDuration(duration);
    // YouTube doesn't provide buffered info easily
    setBuffered(currentTime);
  }, []);

  // Video event handlers
  useEffect(() => {
    if (isYouTube) return; // Skip for YouTube videos

    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => {
      setIsPlaying(true);
    };

    const onPause = () => {
      setIsPlaying(false);
    };

    const onTimeUpdate = () => {
      setCurrentTime(video.currentTime);

      // Update buffered
      if (video.buffered.length > 0) {
        const bufferedEnd = video.buffered.end(video.buffered.length - 1);
        setBuffered(bufferedEnd);
      }
    };

    const onLoadedMetadata = () => {
      setDuration(video.duration);
    };

    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('loadedmetadata', onLoadedMetadata);

    return () => {
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
    };
  }, [isYouTube]);

  // Update video properties
  useEffect(() => {
    if (isYouTube) {
      const player = youtubePlayerRef.current;
      if (player) {
        player.setVolume(volume);
        if (isMuted) {
          player.mute();
        } else {
          player.unMute();
        }
        player.setPlaybackRate(speed);
      }
    } else {
      const video = videoRef.current;
      if (video) {
        video.volume = volume;
        video.muted = isMuted;
        video.playbackRate = speed;
      }
    }
  }, [volume, isMuted, speed, isYouTube]);

  // Video click handler
  const handleVideoClick = useCallback((e) => {
    if (e.target.closest('.custom-controls')) return;
    togglePlay();
  }, [togglePlay]);

  // Focus element helper
  const focusElement = useCallback((id) => {
    setShowOverlay(false);
    setTimeout(() => {
      document.getElementById(id)?.focus();
    }, 100);
  }, []);

  // Settings panel handlers
  const handleFrameSizeChange = useCallback((newSize) => {
    setFrameSize(newSize);
    // Apply frame size to video element
    const video = videoRef.current;
    if (video && newSize.scale !== 'custom') {
      video.style.transform = `scale(${newSize.scale})`;
      video.style.transformOrigin = 'center center';
    } else if (video && newSize.customWidth && newSize.customHeight) {
      video.style.width = `${newSize.customWidth}px`;
      video.style.height = `${newSize.customHeight}px`;
    }
  }, []);

  const handleAspectRatioChange = useCallback((newRatio) => {
    setAspectRatio(newRatio);
    // Apply aspect ratio to video element
    const video = videoRef.current;
    if (video) {
      if (newRatio.mode === 'default') {
        video.style.aspectRatio = '';
        video.style.objectFit = 'contain';
      } else if (newRatio.mode === 'custom') {
        video.style.aspectRatio = `${newRatio.customWidth} / ${newRatio.customHeight}`;
        video.style.objectFit = 'contain';
      } else {
        video.style.aspectRatio = newRatio.mode;
        video.style.objectFit = 'contain';
      }
    }
  }, []);

  const handleWindowSizeChange = useCallback((newSize) => {
    setWindowSize(newSize);
    // In browser environment, adjust the video container size
    const wrapper = videoWrapperRef.current;
    if (wrapper) {
      if (newSize.preset === 'maximize') {
        wrapper.style.width = '100vw';
        wrapper.style.height = '100vh';
      } else if (newSize.preset === 'custom' || newSize.width) {
        wrapper.style.maxWidth = `${newSize.width}px`;
        wrapper.style.maxHeight = `${newSize.height}px`;
      } else {
        // Reset to default
        wrapper.style.maxWidth = '';
        wrapper.style.maxHeight = '';
      }
    }
  }, []);

  const handleFavoriteToggle = useCallback((videoId) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.id === videoId);
      let newFavorites;
      if (exists) {
        newFavorites = prev.filter(f => f.id !== videoId);
      } else {
        const video = playlist.find(v => v.id === videoId);
        if (video) {
          newFavorites = [...prev, { ...video, addedToFavorites: Date.now() }];
        } else {
          newFavorites = prev;
        }
      }
      // Persist to localStorage
      try {
        localStorage.setItem('videoPlayerFavorites', JSON.stringify(newFavorites));
      } catch (e) {
        console.error('Failed to save favorites:', e);
      }
      return newFavorites;
    });
    showToast('favorite');
  }, [playlist, showToast]);

  const handleFavoriteSelect = useCallback((videoId) => {
    const index = playlist.findIndex(v => v.id === videoId);
    if (index === -1) {
      // Video not in playlist, add it from favorites
      const favorite = favorites.find(f => f.id === videoId);
      if (favorite) {
        setPlaylist(prev => [...prev, favorite]);
        setCurrentIndex(playlist.length);
      }
    } else {
      setCurrentIndex(index);
    }
  }, [playlist, favorites]);

  const handleExit = useCallback(() => {
    // Save current state before exit
    try {
      localStorage.setItem('videoPlayerState', JSON.stringify({
        currentIndex,
        currentTime,
        volume,
        speed,
      }));
    } catch (e) {
      console.error('Failed to save state:', e);
    }

    // Stop playback
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }

    // In browser, we can't actually close the tab, so just show a message
    if (globalThis.confirm('Are you sure you want to exit? Your progress has been saved.')) {
      globalThis.location.href = '/';
    }
  }, [currentIndex, currentTime, volume, speed]);

  // Keyboard controls
  useVideoPlayerKeyboard({
    setShowSettingsPanel,
    togglePlay,
    setSpeed,
    showToast,
    skipVideo,
    skipAmount,
    volume,
    setVolume,
    isMuted,
    setIsMuted,
    toggleFullscreen,
    speed,
  });

  return (
    <div className={`video-player-container ${isDark ? 'dark-mode' : 'light-mode'}`}>
      <ContextMenu onFileUpload={handleFileUpload} />
      <div className="container-fluid">
        {/* User Menu */}
        <header className="auth-header d-flex justify-content-end align-items-center py-2 px-3 gap-2">
          <UserButton
            afterSignOutUrl="/"
            appearance={{
              elements: {
                avatarBox: "w-8 h-8"
              }
            }}
          />
        </header>
        <div className="row g-3">
          {/* Playlist Sidebar */}
          <div className="col-12 col-lg-3 order-2 order-lg-1">
            <div className="playlist-col">
              <Playlist
                playlist={playlist}
                currentIndex={currentIndex}
                setCurrentIndex={setCurrentIndex}
                onRemoveVideo={handleRemoveVideo}
                setPlaylist={setPlaylist}
              />
            </div>
          </div>

          {/* Video Player */}
          <div className="col-12 col-lg-9 order-1 order-lg-2">
            <button
              type="button"
              ref={videoWrapperRef}
              className={`video-col ${isFullscreen ? 'fullscreen-mode' : ''}`}
              onClick={handleVideoClick}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleVideoClick(e);
                }
              }}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              style={{
                border: 'none',
                padding: 0,
                width: '100%',
                textAlign: 'left',
                display: 'block',
                background: 'transparent'
              }}
            >
              {/* Theme Toggle */}
              <button
                className="theme-toggle"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleTheme();
                }}
                aria-label="Toggle theme"
              >
                {isDark ? <FaSun /> : <FaMoon />}
              </button>

              {/* Video Element or YouTube Player */}
              {isYouTube ? (
                <YouTubePlayer
                  ref={youtubePlayerRef}
                  videoId={currentItem.youtubeId}
                  onReady={handleYouTubeReady}
                  onStateChange={handleYouTubeStateChange}
                  onTimeUpdate={handleYouTubeTimeUpdate}
                />
              ) : (
                <video
                  ref={videoRef}
                  poster={currentItem.poster}
                  className="w-100"
                  controls={false}
                  loop={loop}
                  playsInline
                >
                  <track
                    kind="captions"
                    src="data:text/vtt;base64,V0VCVlRUCg=="
                    label="Empty"
                    default
                  />
                  {currentItem.captions.map((c, i) => (
                    <track
                      key={c.src || i}
                      label={c.label}
                      kind="captions"
                      srcLang={c.srclang}
                      src={c.src}
                    />
                  ))}
                </video>
              )}

              {/* Overlay Menu */}
              <div className={`video-overlay ${showOverlay ? 'show' : ''}`}>
                <OverlayMenu
                  isPlaying={isPlaying}
                  togglePlay={togglePlay}
                  onSettingClick={() => focusElement('quality-select')}
                  onSpeedClick={() => focusElement('speed-select')}
                  onFullscreenClick={toggleFullscreen}
                />
              </div>

              {/* Playback Toast */}
              {toast && <PlaybackToast type={toast.type} value={toast.value} />}

              {/* Skip Indicator */}
              <SkipIndicator
                seconds={skipIndicator.seconds}
                isVisible={skipIndicator.visible}
                direction={skipIndicator.direction}
              />

              {/* Subtitle Display */}
              {!isYouTube && (
                <SubtitleDisplay
                  currentTime={currentTime}
                  subtitleTrack={currentSubtitleTrack}
                  styles={subtitleStyles}
                  isVisible={subtitlesEnabled}
                />
              )}

              {/* Custom Controls */}
              <CustomControls
                isPlaying={isPlaying}
                togglePlay={togglePlay}
                currentTime={currentTime}
                duration={duration}
                buffered={buffered}
                seekTo={seekTo}
                volume={volume}
                setVolume={setVolume}
                isMuted={isMuted}
                toggleMute={() => setIsMuted(m => !m)}
                speed={speed}
                setSpeed={setSpeed}
                qualityIndex={qualityIndex}
                changeQuality={setQualityIndex}
                sources={currentItem.sources}
                toggleFullscreen={toggleFullscreen}
                togglePiP={togglePiP}
                loop={loop}
                setLoop={setLoop}
                skipTime={skipAmount}
                onChangeSkip={setSkipAmount}
                onShare={shareCurrent}
                isDraggingProgress={isDraggingProgress}
                setIsDraggingProgress={setIsDraggingProgress}
                previewTime={previewTime}
                setPreviewTime={setPreviewTime}
                onFileUpload={handleFileUpload}
                onSkip={skipVideo}
                onAddVideoClick={() => setShowAddVideoModal(true)}
                subtitles={currentItem.captions || []}
                subtitlesEnabled={subtitlesEnabled}
                currentSubtitleIndex={currentItem.captions?.indexOf(currentSubtitleTrack) ?? -1}
                onSubtitleChange={changeSubtitleTrack}
                onSubtitleUpload={handleSubtitleUpload}
                subtitleStyles={subtitleStyles}
                onSubtitleStyleChange={setSubtitleStyles}
                showSubtitleSettings={showSubtitleSettings}
                setShowSubtitleSettings={setShowSubtitleSettings}
                isYouTube={isYouTube}
                onSettingsClick={() => setShowSettingsPanel(true)}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Add Video Modal */}
      <AddVideoModal
        isOpen={showAddVideoModal}
        onClose={() => setShowAddVideoModal(false)}
        onAddVideo={handleAddVideo}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        videoUrl={
          isYouTube
            ? `https://www.youtube.com/watch?v=${currentItem.youtubeId}`
            : (videoRef.current?.currentSrc || currentSource.src)
        }
        videoTitle={currentItem.title}
      />

      {/* Settings Panel Modal */}
      <SettingsPanelModal
        isOpen={showSettingsPanel}
        onClose={() => setShowSettingsPanel(false)}
        currentFrameSize={frameSize}
        onFrameSizeChange={handleFrameSizeChange}
        currentAspectRatio={aspectRatio}
        onAspectRatioChange={handleAspectRatioChange}
        currentWindowSize={windowSize}
        onWindowSizeChange={handleWindowSizeChange}
        favorites={favorites}
        currentVideoId={currentItem.id}
        onFavoriteSelect={handleFavoriteSelect}
        onFavoriteToggle={handleFavoriteToggle}
        onExit={handleExit}
      />
    </div>
  );
}
