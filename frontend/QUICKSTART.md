# 🚀 Quick Start Guide

## Modern Video Player - YouTube-Like Experience

This guide will help you get started with the modern video player in minutes.

---

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Modern web browser

---

## 🛠️ Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd Player/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

---

## 🎮 Basic Controls

### Mouse/Touch Controls
- **Click video**: Play/Pause
- **Click progress bar**: Seek to position
- **Drag progress bar**: Scrub through video
- **Hover progress bar**: See preview time
- **Click theme toggle**: Switch dark/light mode

### Keyboard Shortcuts
- **Space**: Play/Pause
- **←/→**: Skip backward/forward
- **↑/↓**: Volume up/down
- **F**: Fullscreen
- **M**: Mute/Unmute

---

## 🎨 Theme Switching

### Dark Mode (Default)
- Professional dark interface
- Easy on the eyes
- Perfect for low-light environments

### Light Mode
- Clean, bright interface
- High contrast
- Great for well-lit spaces

**Toggle**: Click the sun/moon icon in the top-right corner

---

## 📹 Adding Videos

### Method 1: Upload Local Files
1. Click the upload button (📤) in the controls
2. Select one or multiple video files
3. Videos are added to the playlist automatically

### Method 2: Edit Playlist in Code
```jsx
// In VideoPlayer.jsx
const [playlist, setPlaylist] = useState([
  {
    id: 1,
    title: "My Video",
    sources: [
      { label: "HD", src: "path/to/video.mp4" }
    ],
    poster: "path/to/thumbnail.jpg",
    captions: []
  }
]);
```

### Method 3: HLS Streaming
```jsx
{
  id: 2,
  title: "Live Stream",
  sources: [
    { label: "Auto", src: "https://example.com/stream.m3u8" }
  ],
  poster: "",
  captions: []
}
```

---

## 🎯 Key Features Overview

### 1. **Progress Bar**
- Red progress indicator (YouTube-style)
- Gray buffered content indicator
- Hover to see timestamp
- Smooth dragging

### 2. **Quality Selection**
- Multiple quality options
- Seamless switching
- Maintains playback position

### 3. **Playback Speed**
- 0.25x to 2x speed
- Smooth transitions
- Perfect for learning or entertainment

### 4. **Skip Controls**
- Configurable duration (5s, 10s, 15s, 30s)
- Visual feedback
- Keyboard shortcuts

### 5. **Volume Control**
- Slider with visual feedback
- Mute toggle
- Keyboard control

### 6. **Fullscreen**
- Native fullscreen support
- Maintains aspect ratio
- Exit with Esc

### 7. **Picture-in-Picture**
- Floating video window
- Continues in background
- Easy toggle

---

## 📱 Mobile Experience

### Optimizations
- ✅ Touch-friendly controls (44px minimum)
- ✅ Swipe-friendly progress bar
- ✅ Responsive layout
- ✅ Optimized button sizes
- ✅ Vertical playlist on small screens

### Gestures
- **Tap video**: Play/Pause
- **Tap progress bar**: Seek
- **Drag progress bar**: Scrub
- **Pinch**: Browser zoom (if enabled)

---

## 🎨 Customization

### Change Primary Color
Edit `Player/frontend/src/index.css`:
```css
:root {
  --primary-red: #ff0000; /* Change to your color */
  --accent-blue: #3ea6ff; /* Change to your color */
}
```

### Adjust Spacing
```css
:root {
  --spacing-md: 16px; /* Adjust as needed */
  --spacing-lg: 24px;
}
```

### Modify Animations
```css
:root {
  --transition-fast: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-base: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 🔧 Configuration

### Skip Duration
Change default skip amount in `VideoPlayer.jsx`:
```jsx
const [skipAmount, setSkipAmount] = useState(10); // Change to 5, 15, or 30
```

### Default Volume
```jsx
const [volume, setVolume] = useState(1); // 0 to 1 (0.5 = 50%)
```

### Default Speed
```jsx
const [speed, setSpeed] = useState(1); // 0.25 to 2
```

### Loop by Default
```jsx
const [loop, setLoop] = useState(true); // true or false
```

---

## 🐛 Common Issues

### Issue: Video won't play
**Solution**: 
- Check video URL is accessible
- Verify CORS headers
- Try a different browser
- Check browser console for errors

### Issue: HLS not working
**Solution**:
- Ensure HLS.js is installed
- Check .m3u8 file is accessible
- Verify browser support
- Check network tab

### Issue: Theme not saving
**Solution**:
- Check localStorage is enabled
- Clear browser cache
- Verify ThemeProvider is wrapping App

### Issue: Controls not responding
**Solution**:
- Check JavaScript console
- Verify all dependencies installed
- Try refreshing the page
- Check for conflicting CSS

---

## 📊 Performance Tips

### Optimize Video Files
- Use appropriate codecs (H.264, VP9)
- Compress videos for web
- Provide multiple quality options
- Use poster images

### Reduce Bundle Size
- Import only needed icons
- Use code splitting
- Optimize images
- Enable production build

### Improve Loading
- Preload critical resources
- Use CDN for videos
- Enable browser caching
- Lazy load playlist items

---

## 🎓 Learning Resources

### React Concepts Used
- Hooks (useState, useEffect, useCallback, useRef)
- Context API (Theme management)
- Event handling
- Conditional rendering
- Component composition

### CSS Techniques
- CSS Variables
- Flexbox & Grid
- Media queries
- Animations & Transitions
- Custom scrollbars

### Web APIs
- Video API
- Fullscreen API
- Picture-in-Picture API
- Clipboard API
- Share API

---

## 🚀 Next Steps

1. **Explore the code**: Check out the component structure
2. **Customize the theme**: Make it match your brand
3. **Add your videos**: Build your playlist
4. **Test on devices**: Ensure responsive design works
5. **Deploy**: Build and host your player

---

## 📞 Support

For issues or questions:
1. Check the FEATURES.md documentation
2. Review the code comments
3. Check browser console for errors
4. Test in different browsers

---

## 🎉 Enjoy Your Modern Video Player!

You now have a professional, YouTube-like video player with:
- ✅ Beautiful dark/light themes
- ✅ Smooth animations
- ✅ Responsive design
- ✅ Keyboard shortcuts
- ✅ Touch optimization
- ✅ Accessibility features
- ✅ Modern UI/UX

**Happy watching! 🍿**
