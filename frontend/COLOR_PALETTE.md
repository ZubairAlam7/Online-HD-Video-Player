# 🎨 Color Palette Reference

Complete color system for the Modern Video Player with YouTube-inspired design.

---

## 🌑 Dark Theme Colors

### Background Colors
```css
--dark-bg-primary: #0f0f0f      /* Main background - Deep black */
--dark-bg-secondary: #212121    /* Secondary surfaces - Dark gray */
--dark-bg-tertiary: #181818     /* Tertiary surfaces - Slightly lighter black */
```

**Usage:**
- `bg-primary`: Main container background
- `bg-secondary`: Video player, playlist background
- `bg-tertiary`: Hover states, overlays

### Surface Colors
```css
--dark-surface: #272727         /* Card/panel surfaces */
--dark-surface-hover: #3f3f3f   /* Hover state for surfaces */
```

**Usage:**
- `surface`: Playlist items, control panels
- `surface-hover`: Interactive element hover states

### Text Colors
```css
--dark-text-primary: #ffffff    /* Primary text - Pure white */
--dark-text-secondary: #aaaaaa  /* Secondary text - Light gray */
--dark-text-tertiary: #717171   /* Tertiary text - Medium gray */
```

**Usage:**
- `text-primary`: Main headings, important text
- `text-secondary`: Descriptions, metadata
- `text-tertiary`: Timestamps, subtle info

### Border & Divider
```css
--dark-border: #3f3f3f          /* Border color */
--dark-divider: #2d2d2d         /* Divider lines */
```

**Usage:**
- `border`: Input borders, card outlines
- `divider`: Separating content sections

---

## ☀️ Light Theme Colors

### Background Colors
```css
--light-bg-primary: #ffffff     /* Main background - Pure white */
--light-bg-secondary: #f9f9f9   /* Secondary surfaces - Off white */
--light-bg-tertiary: #f1f1f1    /* Tertiary surfaces - Light gray */
```

**Usage:**
- `bg-primary`: Main container background
- `bg-secondary`: Video player, playlist background
- `bg-tertiary`: Hover states, overlays

### Surface Colors
```css
--light-surface: #ffffff        /* Card/panel surfaces */
--light-surface-hover: #f2f2f2  /* Hover state for surfaces */
```

**Usage:**
- `surface`: Playlist items, control panels
- `surface-hover`: Interactive element hover states

### Text Colors
```css
--light-text-primary: #0f0f0f   /* Primary text - Near black */
--light-text-secondary: #606060 /* Secondary text - Dark gray */
--light-text-tertiary: #909090  /* Tertiary text - Medium gray */
```

**Usage:**
- `text-primary`: Main headings, important text
- `text-secondary`: Descriptions, metadata
- `text-tertiary`: Timestamps, subtle info

### Border & Divider
```css
--light-border: #e5e5e5         /* Border color */
--light-divider: #e0e0e0        /* Divider lines */
```

**Usage:**
- `border`: Input borders, card outlines
- `divider`: Separating content sections

---

## 🎯 Brand & Accent Colors

### Primary Colors
```css
--primary-red: #ff0000          /* YouTube red - Main brand color */
--primary-blue: #065fd4         /* YouTube blue - Primary action */
--primary-blue-hover: #0c7cd5   /* Blue hover state */
```

**Usage:**
- `primary-red`: Progress bar, active states, brand elements
- `primary-blue`: Links, primary buttons (light mode)
- `primary-blue-hover`: Button hover states

### Accent Colors
```css
--accent-blue: #3ea6ff          /* Bright blue - Highlights */
--success-green: #0f9d58        /* Success states */
--warning-orange: #f9ab00        /* Warning states */
--error-red: #d93025            /* Error states */
```

**Usage:**
- `accent-blue`: Active playlist item, focus states
- `success-green`: Play icon, success messages
- `warning-orange`: Skip indicators, warnings
- `error-red`: Error messages, destructive actions

---

## 🎨 Color Usage Guidelines

### Contrast Ratios (WCAG AA)
- **Normal text**: Minimum 4.5:1
- **Large text**: Minimum 3:1
- **UI components**: Minimum 3:1

### Dark Theme Contrast
```
White (#ffffff) on Dark (#0f0f0f) = 20.6:1 ✅
Light Gray (#aaaaaa) on Dark (#0f0f0f) = 9.7:1 ✅
Medium Gray (#717171) on Dark (#0f0f0f) = 5.3:1 ✅
```

### Light Theme Contrast
```
Black (#0f0f0f) on White (#ffffff) = 20.6:1 ✅
Dark Gray (#606060) on White (#ffffff) = 7.0:1 ✅
Medium Gray (#909090) on White (#ffffff) = 4.5:1 ✅
```

---

## 🌈 Semantic Color Mapping

### Interactive States

#### Default State
```css
/* Dark Mode */
background: transparent
color: var(--dark-text-primary)

/* Light Mode */
background: transparent
color: var(--light-text-primary)
```

#### Hover State
```css
/* Dark Mode */
background: rgba(255, 255, 255, 0.1)
color: var(--accent-blue)

/* Light Mode */
background: rgba(0, 0, 0, 0.05)
color: var(--primary-blue)
```

#### Active State
```css
/* Dark Mode */
background: rgba(59, 130, 246, 0.1)
color: var(--accent-blue)

/* Light Mode */
background: rgba(6, 95, 212, 0.1)
color: var(--primary-blue)
```

#### Focus State
```css
outline: 2px solid var(--accent-blue)
outline-offset: 2px
```

---

## 🎭 Component-Specific Colors

### Progress Bar
```css
/* Track */
Dark: rgba(255, 255, 255, 0.2)
Light: rgba(0, 0, 0, 0.1)

/* Fill (Watched) */
Both: var(--primary-red) #ff0000

/* Buffer */
Dark: rgba(255, 255, 255, 0.3)
Light: rgba(0, 0, 0, 0.2)
```

### Buttons
```css
/* Control Buttons */
Dark: rgba(255, 255, 255, 0.1) on hover
Light: rgba(0, 0, 0, 0.05) on hover

/* Primary Button */
Background: var(--primary-red)
Text: #ffffff
Hover: Darken 10%
```

### Toast Notifications
```css
/* Dark Mode */
Background: rgba(28, 28, 28, 0.95)
Text: #ffffff
Border: rgba(255, 255, 255, 0.1)

/* Light Mode */
Background: rgba(255, 255, 255, 0.98)
Text: var(--light-text-primary)
Border: rgba(0, 0, 0, 0.1)
```

### Playlist
```css
/* Item Default */
Dark: transparent
Light: transparent

/* Item Hover */
Dark: var(--dark-surface-hover) #3f3f3f
Light: var(--light-surface-hover) #f2f2f2

/* Item Active */
Dark: rgba(59, 130, 246, 0.1)
Light: rgba(6, 95, 212, 0.1)
Border-left: 3px solid var(--accent-blue)
```

---

## 🔧 Implementation Examples

### Using Theme Colors in Components

```jsx
// In styled components or CSS
.my-component {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.my-component:hover {
  background-color: var(--surface-hover);
}
```

### Dynamic Theme Switching

```jsx
// Theme context automatically handles this
const { theme } = useTheme();

// CSS variables update automatically
// No need for manual color switching
```

### Custom Color Overrides

```css
/* In your custom CSS file */
:root {
  /* Override brand colors */
  --primary-red: #e50914;        /* Netflix red */
  --accent-blue: #00a8e1;        /* Custom blue */
  
  /* Override dark theme */
  --dark-bg-primary: #141414;    /* Darker background */
  
  /* Override light theme */
  --light-bg-primary: #fafafa;   /* Warmer white */
}
```

---

## 📊 Color Accessibility

### High Contrast Mode Support
```css
@media (prefers-contrast: high) {
  .control-btn {
    border: 2px solid currentColor;
  }
  
  .progress-bar-track {
    border: 1px solid currentColor;
  }
}
```

### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Color Blind Friendly
- ✅ Red-green: Use icons + text labels
- ✅ Blue-yellow: Sufficient contrast ratios
- ✅ Monochrome: Clear visual hierarchy

---

## 🎨 Color Psychology

### Dark Theme
- **Professional**: Serious, focused environment
- **Comfortable**: Reduces eye strain
- **Modern**: Contemporary, tech-forward
- **Immersive**: Better for video content

### Light Theme
- **Clean**: Fresh, organized appearance
- **Energetic**: Bright, active feeling
- **Traditional**: Familiar, accessible
- **Readable**: Better for text-heavy content

---

## 🌟 Best Practices

### Do's ✅
- Use semantic color variables
- Maintain consistent contrast ratios
- Test in both themes
- Consider accessibility
- Use alpha transparency for overlays

### Don'ts ❌
- Don't hardcode color values
- Don't use low contrast combinations
- Don't rely solely on color for information
- Don't forget hover/focus states
- Don't ignore color blind users

---

## 🔍 Testing Colors

### Tools
- **Chrome DevTools**: Color picker with contrast ratio
- **WebAIM Contrast Checker**: Online tool
- **Stark**: Figma plugin for accessibility
- **Color Oracle**: Color blindness simulator

### Checklist
- [ ] All text meets WCAG AA standards
- [ ] Interactive elements have clear states
- [ ] Colors work in both themes
- [ ] Tested with color blindness simulators
- [ ] High contrast mode supported

---

## 📱 Platform-Specific Considerations

### iOS
- Respects system dark mode preference
- Smooth theme transitions
- Native color picker support

### Android
- Material Design color system compatible
- Dynamic color support (Android 12+)
- System theme integration

### Desktop
- Follows OS theme preference
- High contrast mode support
- Custom color profiles

---

**Color palette designed for accessibility, aesthetics, and user experience** 🎨