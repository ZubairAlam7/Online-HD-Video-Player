import { useState } from 'react';
import PropTypes from 'prop-types';
import { 
  FaTimes, 
  FaCopy, 
  FaCheck, 
  FaFacebook, 
  FaTwitter, 
  FaWhatsapp, 
  FaTelegram,
  FaLinkedin,
  FaReddit,
} from 'react-icons/fa';
import { IoMdShare, IoMdMail } from 'react-icons/io';

export default function ShareModal({ isOpen, onClose, videoUrl, videoTitle }) {
  const [copied, setCopied] = useState(false);
  const [embedCopied, setEmbedCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(videoUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleCopyEmbed = async () => {
    const embedCode = `<iframe width="560" height="315" src="${videoUrl}" frameborder="0" allowfullscreen></iframe>`;
    try {
      await navigator.clipboard.writeText(embedCode);
      setEmbedCopied(true);
      setTimeout(() => setEmbedCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleShare = (platform) => {
    const encodedUrl = encodeURIComponent(videoUrl);
    const encodedTitle = encodeURIComponent(videoTitle || 'Check out this video');

    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      reddit: `https://reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`,
      email: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: videoTitle || 'Video',
          url: videoUrl,
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Share failed:', err);
        }
      }
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="modal-backdrop" onClick={onClose} />
      <div className="share-modal">
        <div className="modal-header">
          <h2 className="modal-title">
            <IoMdShare /> Share Video
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <FaTimes />
          </button>
        </div>

        <div className="modal-content">
          {/* Copy Link Section */}
          <div className="share-section">
            <label className="section-label">Video Link</label>
            <div className="copy-box">
              <input
                type="text"
                className="link-input"
                value={videoUrl}
                readOnly
                onClick={(e) => e.target.select()}
              />
              <button
                className={`copy-button ${copied ? 'copied' : ''}`}
                onClick={handleCopyLink}
              >
                {copied ? <FaCheck /> : <FaCopy />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Social Share Section */}
          <div className="share-section">
            <label className="section-label">Share on Social Media</label>
            <div className="social-buttons">
              <button
                className="social-button facebook"
                onClick={() => handleShare('facebook')}
                title="Share on Facebook"
              >
                <FaFacebook />
                <span>Facebook</span>
              </button>
              <button
                className="social-button twitter"
                onClick={() => handleShare('twitter')}
                title="Share on Twitter"
              >
                <FaTwitter />
                <span>Twitter</span>
              </button>
              <button
                className="social-button whatsapp"
                onClick={() => handleShare('whatsapp')}
                title="Share on WhatsApp"
              >
                <FaWhatsapp />
                <span>WhatsApp</span>
              </button>
              <button
                className="social-button telegram"
                onClick={() => handleShare('telegram')}
                title="Share on Telegram"
              >
                <FaTelegram />
                <span>Telegram</span>
              </button>
              <button
                className="social-button linkedin"
                onClick={() => handleShare('linkedin')}
                title="Share on LinkedIn"
              >
                <FaLinkedin />
                <span>LinkedIn</span>
              </button>
              <button
                className="social-button reddit"
                onClick={() => handleShare('reddit')}
                title="Share on Reddit"
              >
                <FaReddit />
                <span>Reddit</span>
              </button>
              <button
                className="social-button email"
                onClick={() => handleShare('email')}
                title="Share via Email"
              >
                <IoMdMail />
                <span>Email</span>
              </button>
            </div>
          </div>

          {/* Native Share (Mobile) */}
          {navigator.share && (
            <div className="share-section">
              <button className="native-share-button" onClick={handleNativeShare}>
                <IoMdShare /> Share via...
              </button>
            </div>
          )}

          {/* Embed Code Section */}
          <div className="share-section">
            <label className="section-label">Embed Code</label>
            <div className="copy-box">
              <textarea
                className="embed-input"
                value={`<iframe width="560" height="315" src="${videoUrl}" frameborder="0" allowfullscreen></iframe>`}
                readOnly
                rows="3"
                onClick={(e) => e.target.select()}
              />
              <button
                className={`copy-button ${embedCopied ? 'copied' : ''}`}
                onClick={handleCopyEmbed}
              >
                {embedCopied ? <FaCheck /> : <FaCopy />}
                {embedCopied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        </div>

        <style jsx>{`
          .modal-backdrop {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.7);
            backdrop-filter: blur(4px);
            z-index: var(--z-modal-backdrop);
            animation: fadeIn 0.2s ease;
          }

          .share-modal {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--bg-secondary);
            border-radius: var(--radius-xl);
            box-shadow: var(--shadow-xl);
            width: 90%;
            max-width: 600px;
            max-height: 90vh;
            overflow-y: auto;
            z-index: var(--z-modal);
            animation: slideUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          }

          .modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: var(--spacing-lg);
            border-bottom: 1px solid var(--divider);
          }

          .modal-title {
            display: flex;
            align-items: center;
            gap: var(--spacing-sm);
            font-size: 20px;
            font-weight: 600;
            margin: 0;
            color: var(--text-primary);
          }

          .modal-close {
            width: 36px;
            height: 36px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: transparent;
            border: none;
            border-radius: var(--radius-full);
            color: var(--text-secondary);
            cursor: pointer;
            transition: all var(--transition-fast);
          }

          .modal-close:hover {
            background: var(--surface-hover);
            color: var(--text-primary);
          }

          .modal-content {
            padding: var(--spacing-lg);
          }

          .share-section {
            margin-bottom: var(--spacing-xl);
          }

          .share-section:last-child {
            margin-bottom: 0;
          }

          .section-label {
            display: block;
            margin-bottom: var(--spacing-sm);
            font-size: 14px;
            font-weight: 600;
            color: var(--text-primary);
          }

          .copy-box {
            display: flex;
            gap: var(--spacing-sm);
          }

          .link-input,
          .embed-input {
            flex: 1;
            padding: var(--spacing-md);
            background: var(--surface);
            border: 1px solid var(--border-color);
            border-radius: var(--radius-md);
            color: var(--text-primary);
            font-size: 13px;
            font-family: monospace;
            resize: none;
          }

          .link-input:focus,
          .embed-input:focus {
            outline: none;
            border-color: var(--accent-blue);
          }

          .copy-button {
            display: flex;
            align-items: center;
            gap: var(--spacing-xs);
            padding: var(--spacing-md) var(--spacing-lg);
            background: var(--accent-blue);
            border: none;
            border-radius: var(--radius-md);
            color: white;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: all var(--transition-fast);
            white-space: nowrap;
          }

          .copy-button:hover {
            background: var(--primary-blue-hover);
            transform: translateY(-1px);
          }

          .copy-button.copied {
            background: var(--success-green);
          }

          .social-buttons {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: var(--spacing-sm);
          }

          .social-button {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--spacing-sm);
            padding: var(--spacing-md);
            background: var(--surface);
            border: 1px solid var(--border-color);
            border-radius: var(--radius-md);
            color: var(--text-primary);
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: all var(--transition-fast);
          }

          .social-button:hover {
            transform: translateY(-2px);
            box-shadow: var(--shadow-md);
          }

          .social-button svg {
            font-size: 18px;
          }

          .social-button.facebook:hover {
            background: #1877f2;
            color: white;
            border-color: #1877f2;
          }

          .social-button.twitter:hover {
            background: #1da1f2;
            color: white;
            border-color: #1da1f2;
          }

          .social-button.whatsapp:hover {
            background: #25d366;
            color: white;
            border-color: #25d366;
          }

          .social-button.telegram:hover {
            background: #0088cc;
            color: white;
            border-color: #0088cc;
          }

          .social-button.linkedin:hover {
            background: #0077b5;
            color: white;
            border-color: #0077b5;
          }

          .social-button.reddit:hover {
            background: #ff4500;
            color: white;
            border-color: #ff4500;
          }

          .social-button.email:hover {
            background: #ea4335;
            color: white;
            border-color: #ea4335;
          }

          .native-share-button {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--spacing-sm);
            padding: var(--spacing-md);
            background: var(--accent-blue);
            border: none;
            border-radius: var(--radius-md);
            color: white;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: all var(--transition-fast);
          }

          .native-share-button:hover {
            background: var(--primary-blue-hover);
            transform: translateY(-1px);
            box-shadow: var(--shadow-md);
          }

          /* Mobile responsive */
          @media (max-width: 767.98px) {
            .share-modal {
              width: 95%;
              max-height: 95vh;
            }

            .modal-header {
              padding: var(--spacing-md);
            }

            .modal-content {
              padding: var(--spacing-md);
            }

            .social-buttons {
              grid-template-columns: repeat(2, 1fr);
            }

            .social-button span {
              font-size: 13px;
            }

            .copy-box {
              flex-direction: column;
            }

            .copy-button {
              width: 100%;
              justify-content: center;
            }
          }
        `}</style>
      </div>
    </>
  );
}

ShareModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  videoUrl: PropTypes.string.isRequired,
  videoTitle: PropTypes.string,
};
