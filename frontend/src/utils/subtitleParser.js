/**
 * Subtitle Parser Utility
 * Supports VTT and SRT formats
 */

// Parse timestamp to seconds
export function parseTimestamp(timestamp) {
  // Handle both VTT (00:00:00.000) and SRT (00:00:00,000) formats
  const normalized = timestamp.replace(',', '.');
  const parts = normalized.split(':');
  
  if (parts.length === 3) {
    const [hours, minutes, seconds] = parts;
    return parseFloat(hours) * 3600 + parseFloat(minutes) * 60 + parseFloat(seconds);
  } else if (parts.length === 2) {
    const [minutes, seconds] = parts;
    return parseFloat(minutes) * 60 + parseFloat(seconds);
  }
  return 0;
}

// Parse SRT content
export function parseSRT(content) {
  const cues = [];
  const blocks = content.trim().split(/\n\s*\n/);
  
  for (const block of blocks) {
    const lines = block.trim().split('\n');
    if (lines.length < 2) continue;
    
    // Find the timestamp line (contains -->)
    let timestampLineIndex = lines.findIndex(line => line.includes('-->'));
    if (timestampLineIndex === -1) continue;
    
    const timestampLine = lines[timestampLineIndex];
    const [startTime, endTime] = timestampLine.split('-->').map(t => t.trim());
    
    // Text is everything after the timestamp line
    const text = lines.slice(timestampLineIndex + 1).join('\n').trim();
    
    if (startTime && endTime && text) {
      cues.push({
        start: parseTimestamp(startTime),
        end: parseTimestamp(endTime),
        text: text.replace(/<[^>]*>/g, ''), // Remove HTML tags
      });
    }
  }
  
  return cues;
}

// Parse VTT content
export function parseVTT(content) {
  const cues = [];
  // Remove WEBVTT header and any metadata
  const lines = content.split('\n');
  let i = 0;
  
  // Skip header
  while (i < lines.length && !lines[i].includes('-->')) {
    i++;
  }
  
  // Parse cues
  while (i < lines.length) {
    const line = lines[i].trim();
    
    if (line.includes('-->')) {
      const [startTime, endTimeAndSettings] = line.split('-->');
      const endTime = endTimeAndSettings.split(' ')[0].trim();
      
      // Collect text lines
      const textLines = [];
      i++;
      while (i < lines.length && lines[i].trim() !== '' && !lines[i].includes('-->')) {
        textLines.push(lines[i].trim());
        i++;
      }
      
      const text = textLines.join('\n');
      if (text) {
        cues.push({
          start: parseTimestamp(startTime.trim()),
          end: parseTimestamp(endTime),
          text: text.replace(/<[^>]*>/g, ''),
        });
      }
    } else {
      i++;
    }
  }
  
  return cues;
}

// Auto-detect format and parse
export function parseSubtitles(content, filename = '') {
  const lowerFilename = filename.toLowerCase();
  
  if (lowerFilename.endsWith('.srt') || (!lowerFilename.endsWith('.vtt') && !content.startsWith('WEBVTT'))) {
    return parseSRT(content);
  }
  return parseVTT(content);
}

// Convert SRT to VTT (for native browser support)
export function srtToVtt(srtContent) {
  let vttContent = 'WEBVTT\n\n';
  const cues = parseSRT(srtContent);
  
  cues.forEach((cue, index) => {
    const startTime = formatVTTTime(cue.start);
    const endTime = formatVTTTime(cue.end);
    vttContent += `${index + 1}\n${startTime} --> ${endTime}\n${cue.text}\n\n`;
  });
  
  return vttContent;
}

// Format seconds to VTT timestamp
function formatVTTTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = (seconds % 60).toFixed(3);
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.padStart(6, '0')}`;
}

// Get current subtitle cue based on time
export function getCurrentCue(cues, currentTime) {
  return cues.find(cue => currentTime >= cue.start && currentTime <= cue.end);
}

// Language codes to names mapping
export const languageNames = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  pt: 'Portuguese',
  ru: 'Russian',
  ja: 'Japanese',
  ko: 'Korean',
  zh: 'Chinese',
  ar: 'Arabic',
  hi: 'Hindi',
  nl: 'Dutch',
  pl: 'Polish',
  tr: 'Turkish',
  vi: 'Vietnamese',
  th: 'Thai',
  id: 'Indonesian',
  ms: 'Malay',
  fil: 'Filipino',
};

export function getLanguageName(code) {
  return languageNames[code?.toLowerCase()] || code || 'Unknown';
}
