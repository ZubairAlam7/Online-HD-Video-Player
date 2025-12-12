import React from 'react';
import { MdFastForward, MdFastRewind } from 'react-icons/md';

export default function SkipIndicator({ seconds, isVisible, direction = 'forward' }) {
  if (!isVisible) return null;

  const isForward = direction === 'forward';
  const absSeconds = Math.abs(seconds);

  return (
    <div className={`skip-indicator ${direction}`}>
      <div className="skip-indicator-content">
        {/* Animated circles */}
        <div className="skip-circles">
          <div className="skip-circle circle-1" />
          <div className="skip-circle circle-2" />
          <div className="skip-circle circle-3" />
        </div>

        {/* Icon and text */}
        <div className="skip-info">
          <div className="skip-icon">
            {isForward ? <MdFastForward /> : <MdFastRewind />}
          </div>
          <div className="skip-text">
            <span className="skip-amount">{absSeconds}</span>
            <span className="skip-unit">seconds</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .skip-indicator {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: var(--z-tooltip);
          pointer-events: none;
          animation: skipPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .skip-indicator.forward {
          right: 15%;
        }

        .skip-indicator.backward {
          left: 15%;
        }

        @keyframes skipPop {
          0% {
            opacity: 0;
            transform: translateY(-50%) scale(0.5);
          }
          50% {
            opacity: 1;
            transform: translateY(-50%) scale(1.1);
          }
          100% {
            opacity: 1;
            transform: translateY(-50%) scale(1);
          }
        }

        .skip-indicator-content {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-md);
        }

        .skip-circles {
          position: relative;
          width: 120px;
          height: 120px;
        }

        .skip-circle {
          position: absolute;
          inset: 0;
          border: 3px solid var(--accent-blue);
          border-radius: 50%;
          opacity: 0;
        }

        .skip-circle.circle-1 {
          animation: ripple 0.6s ease-out;
        }

        .skip-circle.circle-2 {
          animation: ripple 0.6s ease-out 0.1s;
        }

        .skip-circle.circle-3 {
          animation: ripple 0.6s ease-out 0.2s;
        }

        @keyframes ripple {
          0% {
            transform: scale(0.8);
            opacity: 1;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }

        .skip-info {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-xs);
          background: rgba(0, 0, 0, 0.9);
          padding: var(--spacing-lg);
          border-radius: var(--radius-xl);
          backdrop-filter: blur(10px);
          box-shadow: var(--shadow-xl);
          min-width: 100px;
        }

        .light-mode .skip-info {
          background: rgba(255, 255, 255, 0.95);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
        }

        .skip-icon {
          font-size: 36px;
          color: var(--accent-blue);
          animation: bounce 0.6s ease-in-out;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .skip-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }

        .skip-amount {
          font-size: 28px;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1;
        }

        .skip-unit {
          font-size: 12px;
          font-weight: 500;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Mobile adjustments */
        @media (max-width: 767.98px) {
          .skip-indicator.forward {
            right: 10%;
          }

          .skip-indicator.backward {
            left: 10%;
          }

          .skip-circles {
            width: 100px;
            height: 100px;
          }

          .skip-info {
            padding: var(--spacing-md);
            min-width: 80px;
          }

          .skip-icon {
            font-size: 28px;
          }

          .skip-amount {
            font-size: 24px;
          }

          .skip-unit {
            font-size: 11px;
          }
        }

        /* Tablet adjustments */
        @media (min-width: 768px) and (max-width: 1023.98px) {
          .skip-circles {
            width: 110px;
            height: 110px;
          }

          .skip-icon {
            font-size: 32px;
          }

          .skip-amount {
            font-size: 26px;
          }
        }
      `}</style>
    </div>
  );
}
