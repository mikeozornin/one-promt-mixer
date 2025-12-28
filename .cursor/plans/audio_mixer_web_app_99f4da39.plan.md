---
name: Audio Mixer Web App
overview: Build a mobile-first React web app for mixing two audio files with real-time volume control, using Vite, Tailwind, shadcn/ui, and Lucide icons, with Netlify deployment configuration.
todos: []
---

# Audio

Mixer Web App Implementation Plan

## Overview

Create a mobile-first web application that allows users to play two audio files simultaneously with independent real-time volume controls.

## Project Structure

```javascript
mixer/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── netlify.toml
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   ├── FileSelector.jsx
│   │   ├── AudioTrack.jsx
│   │   ├── PlayPauseButton.jsx
│   │   └── ui/ (shadcn components)
│   └── hooks/
│       └── useAudioMixer.js
└── public/
```



## Implementation Steps

### 1. Project Setup

- Initialize Vite + React project
- Install dependencies: `react`, `react-dom`, `vite`, `tailwindcss`, `postcss`, `autoprefixer`
- Install UI libraries: `lucide-react`, `shadcn/ui` components (`@radix-ui/react-slider`, `class-variance-authority`, `clsx`, `tailwind-merge`)
- Configure Tailwind with dark mode support (system preference via `media` strategy)

### 2. Core Components

**FileSelector Component** (`src/components/FileSelector.jsx`)

- File input with custom styling
- Display selected file name
- Handle file selection and pass to parent

**AudioTrack Component** (`src/components/AudioTrack.jsx`)

- Display elapsed time (left-aligned) and remaining time (right-aligned)
- Display file name
- Volume slider (0-100%)
- Receive audio element and volume state as props

**PlayPauseButton Component** (`src/components/PlayPauseButton.jsx`)

- Toggle play/pause state
- Use Lucide icons (Play, Pause)
- Styled with shadcn/ui button component

### 3. Audio Logic

**useAudioMixer Hook** (`src/hooks/useAudioMixer.js`)

- Manage two HTML5 Audio elements
- Synchronize play/pause state
- Handle volume changes in real-time
- Track elapsed/remaining time for both tracks
- Update time displays on interval
- Handle audio end events gracefully

### 4. Main App Component

**App.jsx**

- Two states: initial (file selection) and playback
- State management for:
- Selected files (File objects)
- Play/pause state
- Volume levels (0-100 for each track)
- Current time for each track
- Conditional rendering based on playback state
- Responsive layout optimized for mobile

### 5. Styling

- Mobile-first responsive design
- Dark mode via system preference (no toggle needed)
- Use Tailwind utilities for layout
- shadcn/ui components for consistent UI
- Proper spacing and typography for mobile screens

### 6. Netlify Deployment

- Create `netlify.toml` with build settings
- Configure build command: `npm run build`
- Set publish directory: `dist`
- Ensure proper routing (SPA fallback)

## Technical Details

### Audio Implementation

- Use HTML5 Audio API for simplicity
- Create two `<audio>` elements programmatically
- Sync playback using `play()` and `pause()` methods
- Volume control via `volume` property (0.0-1.0)
- Time tracking via `currentTime` and `duration` properties
- Update UI every 100ms for smooth time display

### State Management

- React useState for local state
- No external state management needed for this simple app

### Layout Structure

- Initial state: vertical stack of file selectors + play button
- Playback state: vertical stack of two track controls + play/pause button
- Mobile-optimized spacing and touch targets

## Files to Create/Modify

1. **package.json** - Dependencies and scripts
2. **vite.config.js** - Vite configuration
3. **tailwind.config.js** - Tailwind with dark mode
4. **postcss.config.js** - PostCSS configuration
5. **index.html** - HTML entry point
6. **src/main.jsx** - React entry point
7. **src/App.jsx** - Main application component
8. **src/index.css** - Global styles with Tailwind directives
9. **src/components/FileSelector.jsx** - File selection component
10. **src/components/AudioTrack.jsx** - Track display and controls
11. **src/components/PlayPauseButton.jsx** - Play/pause control
12. **src/hooks/useAudioMixer.js** - Audio mixing logic
13. **netlify.toml** - Netlify deployment configuration

## Dependencies

- `react`, `react-dom` - React framework
- `vite` - Build tool
- `tailwindcss`, `postcss`, `autoprefixer` - Styling