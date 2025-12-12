import PropTypes from 'prop-types';
import {
  FaPlay,
  FaPause,
  FaVolumeUp,
  FaVolumeDown,
  FaVolumeMute,
  FaClosedCaptioning,
} from 'react-icons/fa';
import { IoMdCheckmark } from 'react-icons/io';
import { MdFastForward, MdFastRewind } from 'react-icons/md';
import './PlaybackToast.css';

export default function PlaybackToast({ type, value = 0, duration = 0 }) {
  if (!type) return null;

  const isSkip = type === 'skip';
  const isForward = isSkip && value > 0;

  // Compute percent of duration for the ring (for skip animations)
  const percent = (() => {
    if (!isSkip || !duration || duration <= 0) return 0;
    return Math.min(1, Math.abs(value) / duration);
  })();

  // SVG ring parameters
  const size = 80;
  const stroke = 4;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - percent);

  const renderIcon = () => {
    switch (type) {
      case 'skip':
        return isForward ? <MdFastForward /> : <MdFastRewind />;
      case 'play':
        return <FaPlay />;
      case 'pause':
        return <FaPause />;
      case 'share':
        return <IoMdCheckmark />;
      case 'volume':
        if (value === 0) return <FaVolumeMute />;
        if (value < 50) return <FaVolumeDown />;
        return <FaVolumeUp />;
      case 'subtitle':
        return <FaClosedCaptioning />;
      case 'speed':
        return <MdFastForward />;
      default:
        return null;
    }
  };

  const renderText = () => {
    switch (type) {
      case 'skip':
        return `${isForward ? '+' : ''}${value}s`;
      case 'play':
        return 'Playing';
      case 'pause':
        return 'Paused';
      case 'share':
        return 'Link copied';
      case 'volume':
        return `${value}%`;
      case 'subtitle':
        return 'Subtitles loaded';
      case 'speed':
        return typeof value === 'string' ? value : `${value}x`;
      default:
        return '';
    }
  };

  return (
    <output className="playback-toast" aria-live="polite">
      <div className={`toast-inner toast-${type}`}>
        {isSkip ? (
          <div className="skip-wrap">
            <svg
              width={size}
              height={size}
              className="skip-ring"
              viewBox={`0 0 ${size} ${size}`}
              aria-hidden="true"
            >
              {/* Background circle */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth={stroke}
                fill="none"
              />
              {/* Progress circle */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="currentColor"
                strokeWidth={stroke}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
                style={{
                  transition: 'stroke-dashoffset 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              />
            </svg>
            <div className="toast-content">
              <div className="toast-icon">{renderIcon()}</div>
              <div className="toast-text">{renderText()}</div>
            </div>
          </div>
        ) : (
          <div className="toast-content">
            <div className="toast-icon">{renderIcon()}</div>
            <div className="toast-text">{renderText()}</div>
          </div>
        )}
      </div>
    </output>
  );
}

PlaybackToast.propTypes = {
  type: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  duration: PropTypes.number,
};

