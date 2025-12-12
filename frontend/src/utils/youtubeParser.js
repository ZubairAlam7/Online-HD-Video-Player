/**
 * YouTube URL Parser and Video Extractor
 * Supports various YouTube URL formats and extracts video information
 */

/**
 * Extract YouTube video ID from various URL formats
 * @param {string} url - YouTube URL
 * @returns {string|null} - Video ID or null if invalid
 */
export function extractYouTubeId(url) {
  if (!url) return null;

  // Remove whitespace
  url = url.trim();

  // Regular YouTube URLs
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/)([^&\n?#]+)/,
    /youtube\.com\/shorts\/([^&\n?#]+)/,
    /youtube\.com\/live\/([^&\n?#]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  // Check if it's already just an ID (11 characters)
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) {
    return url;
  }

  return null;
}

/**
 * Get YouTube video thumbnail URL
 * @param {string} videoId - YouTube video ID
 * @param {string} quality - Thumbnail quality (default, hq, mq, sd, maxres)
 * @returns {string} - Thumbnail URL
 */
export function getYouTubeThumbnail(videoId, quality = 'hq') {
  const qualityMap = {
    default: 'default.jpg',
    mq: 'mqdefault.jpg',
    hq: 'hqdefault.jpg',
    sd: 'sddefault.jpg',
    maxres: 'maxresdefault.jpg',
  };

  const filename = qualityMap[quality] || qualityMap.hq;
  return `https://img.youtube.com/vi/${videoId}/${filename}`;
}

/**
 * Get YouTube embed URL
 * @param {string} videoId - YouTube video ID
 * @param {object} options - Embed options
 * @returns {string} - Embed URL
 */
export function getYouTubeEmbedUrl(videoId, options = {}) {
  const {
    autoplay = 0,
    controls = 1,
    modestbranding = 1,
    rel = 0,
    start = 0,
  } = options;

  const params = new URLSearchParams({
    autoplay,
    controls,
    modestbranding,
    rel,
    ...(start > 0 && { start }),
  });

  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

/**
 * Validate YouTube URL
 * @param {string} url - URL to validate
 * @returns {boolean} - True if valid YouTube URL
 */
export function isValidYouTubeUrl(url) {
  return extractYouTubeId(url) !== null;
}

/**
 * Parse YouTube URL and extract video information
 * @param {string} url - YouTube URL
 * @returns {object|null} - Video information or null
 */
export function parseYouTubeUrl(url) {
  const videoId = extractYouTubeId(url);
  
  if (!videoId) return null;

  return {
    id: videoId,
    url: `https://www.youtube.com/watch?v=${videoId}`,
    embedUrl: getYouTubeEmbedUrl(videoId),
    thumbnail: getYouTubeThumbnail(videoId),
    thumbnailHD: getYouTubeThumbnail(videoId, 'maxres'),
  };
}

/**
 * Get video title from YouTube (requires API or scraping)
 * For now, returns a placeholder. In production, use YouTube Data API
 * @param {string} videoId - YouTube video ID
 * @returns {Promise<string>} - Video title
 */
export async function getYouTubeTitle(videoId) {
  // In production, use YouTube Data API v3
  // For now, return a formatted title
  return `YouTube Video (${videoId})`;
}

/**
 * Create video object from YouTube URL
 * @param {string} url - YouTube URL
 * @returns {Promise<object|null>} - Video object for playlist
 */
export async function createVideoFromYouTube(url) {
  const parsed = parseYouTubeUrl(url);
  
  if (!parsed) return null;

  const title = await getYouTubeTitle(parsed.id);

  return {
    id: `yt-${parsed.id}-${Date.now()}`,
    title: title,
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
}

/**
 * Extract timestamp from YouTube URL
 * @param {string} url - YouTube URL
 * @returns {number} - Start time in seconds
 */
export function extractYouTubeTimestamp(url) {
  const match = url.match(/[?&]t=(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}
