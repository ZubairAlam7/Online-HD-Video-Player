# 🎬 Modern Video Player

A professional, YouTube-inspired video player built with React, featuring a sleek modern design, dark/light themes, and comprehensive playback controls.

![Video Player](https://img.shields.io/badge/React-19.1.1-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-production-success)

---

## ✨ Features

### 🎨 **Modern UI/UX**
- **YouTube-inspired design** with clean, minimalist interface
- **Dark & Light themes** with smooth transitions
- **Responsive layout** optimized for all devices
- **Smooth animations** and micro-interactions
- **Professional color palettes** for both themes

### 🆕 **NEW: Advanced Features**
- **Enhanced Skip Indicators** - Beautiful animated feedback when skipping
- **YouTube Integration** - Add YouTube videos directly to playlist
- **Advanced Share Options** - Share across multiple platforms
- **Playlist Management** - Create, organize, and manage playlists

### 🎮 **Playback Controls**
- ▶️ Play/Pause with keyboard shortcuts
- ⏩ Skip forward/backward (configurable duration)
- 🔊 Volume control with slider
- ⚡ Playback speed (0.25x - 2x)
- 🔁 Loop mode
- 📺 Fullscreen support
- 🖼️ Picture-in-Picture mode
- 🎯 Quality selection (HLS & MP4)

### 📱 **Mobile Optimized**
- Touch-friendly controls (44px minimum)
- Swipe-friendly progress bar
- Responsive layout
- Optimized button sizes
- Vertical playlist on small screens

### ⌨️ **Keyboard Shortcuts**
- `Space` - Play/Pause
- `←/→` - Skip backward/forward
- `↑/↓` - Volume up/down
- `F` - Fullscreen
- `M` - Mute/Unmute
- `Shift + Arrow` - Skip 30 seconds

### ♿ **Accessibility**
- ARIA labels on all controls
- Keyboard navigation support
- Screen reader friendly
- High contrast mode support
- Focus indicators

### 🎯 **Advanced Features**
- HLS adaptive streaming support
- Multiple quality sources
- File upload support
- **YouTube URL parser** - Add videos from YouTube
- **Multi-platform sharing** - Facebook, Twitter, WhatsApp, etc.
- **Enhanced skip indicators** - Animated visual feedback
- Buffering indicator
- Preview on hover
- Toast notifications
- **Full playlist management** - Add, remove, organize

---

## 🚀 Quick Start

### Installation

```bash
# Navigate to frontend directory
cd Player/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
Player/frontend/
├── src/
│   ├── components/
│   │   ├── VideoPlayer.jsx       # Main player component
│   │   ├── VideoPlayer.css       # Player styles
│   │   ├── CustomControls.jsx    # Control bar component
│   │   ├── Playlist.jsx          # Playlist component
│   │   └── PlaybackToast.jsx     # Toast notifications
│   ├── context/
│   │   └── ThemeContext.jsx      # Theme management
│   ├── App.jsx                   # Root component
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── public/                       # Static assets
├── FEATURES.md                   # Detailed feature docs
├── QUICKSTART.md                 # Quick start guide
└── package.json                  # Dependencies
```

---

## 🎨 Themes

### Dark Mode (Default)
- Deep blacks and subtle grays
- YouTube red accents (#ff0000)
- Blue highlights (#3ea6ff)
- Easy on the eyes

### Light Mode
- Clean whites and light grays
- Professional blue (#065fd4)
- High contrast
- Perfect for bright environments

**Toggle**: Click the sun/moon icon in the top-right corner

---

## 🎯 Usage

### Basic Implementation

```jsx
import VideoPlayer from './components/VideoPlayer';

function App() {
  return <VideoPlayer />;
}
```

### Custom Playlist

```jsx
const playlist = [
  {
    id: 1,
    title: "My Video",
    sources: [
      { label: "1080p", src: "video-1080p.mp4" },
      { label: "720p", src: "video-720p.mp4" }
    ],
    poster: "thumbnail.jpg",
    captions: []
  }
];
```

### HLS Streaming

```jsx
{
  id: 2,
  title: "Live Stream",
  sources: [
    { label: "Auto", src: "https://example.com/stream.m3u8" }
  ],
  poster: "poster.jpg",
  captions: []
}
```

---

## 🛠️ Technologies

- **React 19.1.1** - UI framework
- **Vite 7.1.7** - Build tool
- **HLS.js 1.6.13** - Adaptive streaming
- **React Icons 5.5.0** - Icon library
- **Bootstrap 5.3.8** - Grid system
- **Tailwind CSS 4.1.13** - Utility classes

---

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1200px

---

## 🎓 Key Components

### VideoPlayer
Main component managing video state, playback, and user interactions.

### CustomControls
Control bar with play/pause, progress bar, volume, speed, quality, and more.

### Playlist
Sidebar showing all videos with visual indicators for current playback.

### PlaybackToast
Animated notifications for user actions (play, pause, skip, volume).

### ThemeContext
Global theme management with localStorage persistence.

---

## 🔧 Configuration

### Change Skip Duration
```jsx
const [skipAmount, setSkipAmount] = useState(10); // seconds
```

### Default Volume
```jsx
const [volume, setVolume] = useState(1); // 0 to 1
```

### Default Speed
```jsx
const [speed, setSpeed] = useState(1); // 0.25 to 2
```

### Enable Loop
```jsx
const [loop, setLoop] = useState(false);
```

---

## 🎨 Customization

### Colors
Edit `src/index.css`:
```css
:root {
  --primary-red: #ff0000;
  --accent-blue: #3ea6ff;
  --primary-blue: #065fd4;
}
```

### Spacing
```css
:root {
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
}
```

### Animations
```css
:root {
  --transition-fast: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-base: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 📚 Documentation

- **[FEATURES.md](./FEATURES.md)** - Comprehensive feature documentation
- **[NEW_FEATURES.md](./NEW_FEATURES.md)** - 🆕 Latest advanced features
- **[YOUTUBE_INTEGRATION.md](./YOUTUBE_INTEGRATION.md)** - 🎬 YouTube playback guide
- **[QUICKSTART.md](./QUICKSTART.md)** - Quick start guide
- **[COLOR_PALETTE.md](./COLOR_PALETTE.md)** - Color system reference
- **[VISUAL_GUIDE.md](./VISUAL_GUIDE.md)** - Visual design guide
- **[CHANGELOG.md](./CHANGELOG.md)** - Version history
- **[TODO.md](../../TODO.md)** - Development roadmap

---

## 🐛 Troubleshooting

### Video Won't Play
- Verify video URL is accessible
- Check CORS headers
- Try different browser
- Check console for errors

### HLS Not Working
- Ensure HLS.js is installed
- Verify .m3u8 file accessibility
- Check browser support
- Review network tab

### Theme Not Persisting
- Check localStorage permissions
- Clear browser cache
- Verify ThemeProvider wrapper

---

## 🚀 Performance

### Optimizations
- Lazy loading components
- Debounced progress updates
- Efficient event listeners
- Minimal re-renders
- Code splitting ready

### Best Practices
- Use appropriate video codecs
- Compress videos for web
- Provide multiple qualities
- Use poster images
- Enable browser caching

---

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

---

## 📄 License

MIT License - feel free to use in your projects!

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 🎉 Acknowledgments

- Inspired by YouTube's video player
- Built with modern React best practices
- Designed for accessibility and performance

---

## 📞 Support

For detailed documentation, see:
- [FEATURES.md](./FEATURES.md) - All features explained
- [QUICKSTART.md](./QUICKSTART.md) - Getting started guide

---

**Built with ❤️ using React and modern web technologies**

🎬 **Enjoy your modern video player!**
