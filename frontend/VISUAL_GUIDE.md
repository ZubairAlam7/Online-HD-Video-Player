# 🎨 Visual Guide

A visual walkthrough of the Modern Video Player's design and features.

---

## 🌓 Theme Comparison

### Dark Mode (Default)
```
┌─────────────────────────────────────────────────────────┐
│  🌙 Theme Toggle                                        │
│                                                         │
│  ┌───────────────────────────────────────────────────┐ │
│  │                                                   │ │
│  │              VIDEO PLAYER AREA                    │ │
│  │           (Deep Black #0f0f0f)                    │ │
│  │                                                   │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬ │
│  ⏮ ⏯ ⏭  🔊 ━━━━  🔁  ⚙️  📺  ⛶                      │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Colors:**
- Background: `#0f0f0f` (Deep Black)
- Surface: `#212121` (Dark Gray)
- Text: `#ffffff` (White)
- Accent: `#ff0000` (YouTube Red)
- Highlight: `#3ea6ff` (Bright Blue)

### Light Mode
```
┌─────────────────────────────────────────────────────────┐
│  ☀️ Theme Toggle                                        │
│                                                         │
│  ┌───────────────────────────────────────────────────┐ │
│  │                                                   │ │
│  │              VIDEO PLAYER AREA                    │ │
│  │            (Pure White #ffffff)                   │ │
│  │                                                   │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬ │
│  ⏮ ⏯ ⏭  🔊 ━━━━  🔁  ⚙️  📺  ⛶                      │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Colors:**
- Background: `#ffffff` (Pure White)
- Surface: `#f9f9f9` (Off White)
- Text: `#0f0f0f` (Near Black)
- Accent: `#ff0000` (YouTube Red)
- Highlight: `#065fd4` (Professional Blue)

---

## 🎮 Control Bar Layout

### Desktop View (> 1024px)
```
┌──────────────────────────────────────────────────────────────────┐
│  0:00 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 10:00  │
│                                                                  │
│  ⏮ ⏯ ⏭  🔊 ━━━━  🔁     [10s▼] [1x▼] [HD▼] 🔗 📤 📺 ⛶      │
└──────────────────────────────────────────────────────────────────┘
```

**Left Controls:**
- Skip Backward (⏮)
- Play/Pause (⏯)
- Skip Forward (⏭)
- Volume (🔊)
- Volume Slider (━━━━)
- Loop (🔁)

**Right Controls:**
- Skip Duration Selector ([10s▼])
- Speed Selector ([1x▼])
- Quality Selector ([HD▼])
- Share (🔗)
- Upload (📤)
- Picture-in-Picture (📺)
- Fullscreen (⛶)

### Mobile View (< 768px)
```
┌────────────────────────────────────┐
│  0:00 ━━━━━━━━━━━━━━━━━━━━ 10:00 │
│                                    │
│  ⏮  ⏯  ⏭  🔁         ⛶           │
└────────────────────────────────────┘
```

**Visible Controls:**
- Skip Backward
- Play/Pause
- Skip Forward
- Loop
- Fullscreen

**Hidden Controls:**
- Volume slider (tap volume icon)
- Speed selector (overlay menu)
- Quality selector (overlay menu)
- Share, Upload, PiP (overflow menu)

---

## 📊 Progress Bar States

### Default State
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```
- Height: 3px
- Color: `rgba(255, 255, 255, 0.2)` (Dark) / `rgba(0, 0, 0, 0.1)` (Light)

### Hover State
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                    ⬆ 1:23
```
- Height: 5px
- Tooltip shows timestamp
- Thumb becomes visible

### Playing State
```
████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
```
- Red fill: `#ff0000`
- Shows watched portion
- Smooth animation

### Buffering State
```
████████████████▓▓▓▓▓▓▓▓░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
```
- Red fill: Watched
- Gray fill: Buffered
- White/Black: Unwatched

---

## 🎯 Button States

### Default
```
┌─────┐
│  ⏯  │  Transparent background
└─────┘  White/Black icon
```

### Hover
```
┌─────┐
│  ⏯  │  Light background (rgba)
└─────┘  Blue icon (#3ea6ff)
```

### Active
```
┌─────┐
│  ⏯  │  Blue background (rgba)
└─────┘  Blue icon (#3ea6ff)
```

### Focus
```
┌─────┐
│  ⏯  │  2px blue outline
└─────┘  Outline offset: 2px
```

---

## 📱 Responsive Layouts

### Desktop (> 1024px)
```
┌────────────────────────────────────────────────────┐
│                                                    │
│  ┌──────────────────────┐  ┌──────────────────┐  │
│  │                      │  │   PLAYLIST       │  │
│  │                      │  │                  │  │
│  │    VIDEO PLAYER      │  │  • Video 1 ▶    │  │
│  │                      │  │  • Video 2       │  │
│  │                      │  │  • Video 3       │  │
│  └──────────────────────┘  │  • Video 4       │  │
│  ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬  │  • Video 5       │  │
│  ⏮ ⏯ ⏭ 🔊━━ 🔁 ⚙️ 📺 ⛶  └──────────────────┘  │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Tablet (768px - 1024px)
```
┌────────────────────────────────────────┐
│                                        │
│  ┌──────────────────┐  ┌────────────┐ │
│  │                  │  │ PLAYLIST   │ │
│  │  VIDEO PLAYER    │  │            │ │
│  │                  │  │ • Video 1▶ │ │
│  └──────────────────┘  │ • Video 2  │ │
│  ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬  │ • Video 3  │ │
│  ⏮ ⏯ ⏭ 🔊 🔁 ⚙️ ⛶    └────────────┘ │
│                                        │
└────────────────────────────────────────┘
```

### Mobile (< 768px)
```
┌──────────────────────────┐
│                          │
│  ┌────────────────────┐  │
│  │                    │  │
│  │   VIDEO PLAYER     │  │
│  │                    │  │
│  └────────────────────┘  │
│  ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬  │
│  ⏮  ⏯  ⏭  🔁      ⛶    │
│                          │
│  ┌────────────────────┐  │
│  │    PLAYLIST        │  │
│  │  • Video 1 ▶       │  │
│  │  • Video 2         │  │
│  │  • Video 3         │  │
│  └────────────────────┘  │
│                          │
└──────────────────────────┘
```

---

## 🎭 Toast Notifications

### Play/Pause Toast
```
┌──────────────┐
│  ▶  Playing  │
└──────────────┘
```

### Skip Toast
```
┌──────────────┐
│  ⏩  +10s    │
│  ◯◯◯◯◯◯◯◯   │  (Circular progress)
└──────────────┘
```

### Volume Toast
```
┌──────────────┐
│  🔊  75%     │
└──────────────┘
```

### Share Toast
```
┌──────────────────┐
│  ✓  Link copied  │
└──────────────────┘
```

**Animation:**
- Fade in with scale (0.8 → 1.05 → 1)
- Duration: 0.6s
- Easing: cubic-bezier(0.34, 1.56, 0.64, 1)
- Auto-dismiss: 900ms

---

## 📋 Playlist Design

### Playlist Item (Default)
```
┌────────────────────────────────────┐
│  📁 Videos / Tutorial              │
│  🎬 Introduction.mp4               │
└────────────────────────────────────┘
```

### Playlist Item (Hover)
```
┌────────────────────────────────────┐
│  📁 Videos / Tutorial              │
│  🎬 Introduction.mp4           ⋮   │  (Background: lighter)
└────────────────────────────────────┘
```

### Playlist Item (Active/Playing)
```
┌────────────────────────────────────┐
│ ▶ 📁 Videos / Tutorial             │  (Blue accent)
│   🎬 Introduction.mp4           ⋮   │  (Blue background)
└────────────────────────────────────┘
```

**Features:**
- Now playing indicator (animated ▶)
- File path with folder icon
- Hover effects
- Context menu (⋮)
- Blue left border when active

---

## 🎨 Color Usage Examples

### Dark Theme
```
Background:  ████████  #0f0f0f
Surface:     ████████  #212121
Text:        ████████  #ffffff
Secondary:   ████████  #aaaaaa
Accent:      ████████  #ff0000
Highlight:   ████████  #3ea6ff
```

### Light Theme
```
Background:  ████████  #ffffff
Surface:     ████████  #f9f9f9
Text:        ████████  #0f0f0f
Secondary:   ████████  #606060
Accent:      ████████  #ff0000
Highlight:   ████████  #065fd4
```

---

## ⌨️ Keyboard Shortcuts Visual

```
┌─────────────────────────────────────────┐
│  KEYBOARD SHORTCUTS                     │
├─────────────────────────────────────────┤
│  [Space]        Play / Pause            │
│  [←] [→]        Skip 10s                │
│  [Shift + →]    Skip 30s                │
│  [↑] [↓]        Volume ±10%             │
│  [F]            Fullscreen              │
│  [M]            Mute / Unmute           │
└─────────────────────────────────────────┘
```

---

## 🎯 Touch Targets

### Minimum Sizes
```
Mobile:   44px × 44px  ✅
Tablet:   42px × 42px  ✅
Desktop:  40px × 40px  ✅
```

### Spacing
```
Between buttons:  8px minimum
Around controls:  16px padding
Touch area:       Extends beyond visual
```

---

## 🌈 Animation Examples

### Button Hover
```
Default → Hover
  ↓        ↓
 ⏯       ⏯
        (lifts 2px)
        (background fades in)
        (color changes to blue)
```

### Progress Bar Hover
```
Default:  ━━━━━━━━━━━━━━━━  (3px height)
Hover:    ━━━━━━━━━━━━━━━━  (5px height)
          ⬆ 1:23 (tooltip appears)
```

### Theme Toggle
```
Dark → Light
 🌙  →  ☀️
(rotates 180°)
(0.3s transition)
```

### Toast Pop
```
Frame 1:  ·  (scale: 0.8, opacity: 0)
Frame 2:  ○  (scale: 1.05, opacity: 1)
Frame 3:  ●  (scale: 1, opacity: 1)
```

---

## 📐 Spacing System

```
XS:   ▪        4px
SM:   ▪▪       8px
MD:   ▪▪▪▪     16px
LG:   ▪▪▪▪▪▪   24px
XL:   ▪▪▪▪▪▪▪▪ 32px
2XL:  ▪▪▪▪▪▪▪▪▪▪▪▪ 48px
```

**Usage:**
- Component padding: MD (16px)
- Button spacing: SM (8px)
- Section spacing: LG (24px)
- Page margins: XL (32px)

---

## 🎬 Video States

### Loading
```
┌────────────────────┐
│                    │
│    ⏳ Loading...   │
│                    │
└────────────────────┘
```

### Playing
```
┌────────────────────┐
│                    │
│    ▶ Playing       │
│    ████░░░░░░░░    │
└────────────────────┘
```

### Paused
```
┌────────────────────┐
│                    │
│    ⏸ Paused        │
│    ████░░░░░░░░    │
└────────────────────┘
```

### Buffering
```
┌────────────────────┐
│                    │
│    ⏳ Buffering... │
│    ████▓▓░░░░░░    │
└────────────────────┘
```

---

## 🎨 Visual Hierarchy

```
Level 1: Video Player (Primary Focus)
         ┌─────────────────────┐
         │                     │
         │   MAIN VIDEO        │
         │                     │
         └─────────────────────┘

Level 2: Controls (Secondary)
         ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬
         ⏮ ⏯ ⏭ 🔊 ━━━━ ⚙️ ⛶

Level 3: Playlist (Tertiary)
         ┌──────────────┐
         │ • Video 1 ▶  │
         │ • Video 2    │
         │ • Video 3    │
         └──────────────┘
```

---

**This visual guide helps understand the design system and user interface at a glance** 🎨
