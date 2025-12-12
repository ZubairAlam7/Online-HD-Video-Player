import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';

/**
 * YouTube Player Component
 * Wraps YouTube iframe with controls API
 */
const YouTubePlayer = forwardRef(({ videoId, onReady, onStateChange, onTimeUpdate }, ref) => {
  const iframeRef = useRef(null);
  const playerRef = useRef(null);
  const intervalRef = useRef(null);

  useImperativeHandle(ref, () => ({
    play: () => {
      if (playerRef.current && playerRef.current.playVideo) {
        playerRef.current.playVideo();
      }
    },
    pause: () => {
      if (playerRef.current && playerRef.current.pauseVideo) {
        playerRef.current.pauseVideo();
      }
    },
    getCurrentTime: () => {
      if (playerRef.current && playerRef.current.getCurrentTime) {
        return playerRef.current.getCurrentTime();
      }
      return 0;
    },
    getDuration: () => {
      if (playerRef.current && playerRef.current.getDuration) {
        return playerRef.current.getDuration();
      }
      return 0;
    },
    seekTo: (seconds) => {
      if (playerRef.current && playerRef.current.seekTo) {
        playerRef.current.seekTo(seconds, true);
      }
    },
    setVolume: (volume) => {
      if (playerRef.current && playerRef.current.setVolume) {
        playerRef.current.setVolume(volume * 100);
      }
    },
    mute: () => {
      if (playerRef.current && playerRef.current.mute) {
        playerRef.current.mute();
      }
    },
    unMute: () => {
      if (playerRef.current && playerRef.current.unMute) {
        playerRef.current.unMute();
      }
    },
    setPlaybackRate: (rate) => {
      if (playerRef.current && playerRef.current.setPlaybackRate) {
        playerRef.current.setPlaybackRate(rate);
      }
    },
    getPlayerState: () => {
      if (playerRef.current && playerRef.current.getPlayerState) {
        return playerRef.current.getPlayerState();
      }
      return -1;
    },
  }));

  useEffect(() => {
    // Load YouTube IFrame API
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        initPlayer();
      };
    } else {
      initPlayer();
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, [videoId]);

  const initPlayer = () => {
    if (!window.YT || !window.YT.Player) {
      setTimeout(initPlayer, 100);
      return;
    }

    if (playerRef.current) {
      playerRef.current.destroy();
    }

    playerRef.current = new window.YT.Player(iframeRef.current, {
      videoId: videoId,
      playerVars: {
        autoplay: 0,
        controls: 0,
        modestbranding: 1,
        rel: 0,
        showinfo: 0,
        fs: 0,
        playsinline: 1,
      },
      events: {
        onReady: (event) => {
          if (onReady) onReady(event);
          
          // Start time update interval
          intervalRef.current = setInterval(() => {
            if (playerRef.current && playerRef.current.getCurrentTime) {
              const currentTime = playerRef.current.getCurrentTime();
              const duration = playerRef.current.getDuration();
              if (onTimeUpdate) {
                onTimeUpdate({ currentTime, duration });
              }
            }
          }, 100);
        },
        onStateChange: (event) => {
          if (onStateChange) onStateChange(event);
        },
      },
    });
  };

  return (
    <div className="youtube-player-wrapper">
      <div ref={iframeRef} className="youtube-player" />
      <style jsx>{`
        .youtube-player-wrapper {
          position: relative;
          width: 100%;
          padding-bottom: 56.25%; /* 16:9 aspect ratio */
          background: #000;
        }

        .youtube-player {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .youtube-player iframe {
          width: 100%;
          height: 100%;
        }
      `}</style>
    </div>
  );
});

YouTubePlayer.displayName = 'YouTubePlayer';

export default YouTubePlayer;
