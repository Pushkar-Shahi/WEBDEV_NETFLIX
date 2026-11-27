# 🎬 Netflix Clone - Wireframe (WEBDEV_NETFLIX)

An interactive, pixel-perfect web application implementation of the **Netflix Clone — Wireframe** designed in Figma.

## 🔗 Figma Source
- **Original Wireframe Design:** [Netflix Clone — Wireframe](https://www.figma.com/design/OLxKezWN9CwWEk04XZ5ExU/Netflix-Clone---Wireframe--Copy-)
- **Covered Frames / Node IDs:**
  - `1:6` - **Home Screen**: Navbar, Hero Billboard, Movie Rows ("Trending Now", "Continue Watching", "Because You Watched…")
  - `1:111` - **Profile Select Screen**: "Who's watching?", 4 user profiles, Manage Profiles
  - `1:131` - **Title Details Modal**: Trailer banner, playback actions, synopsis, cast/genres sidebar, interactive episode guide
  - `1:163` - **Video Player Screen**: "Back to Browse", simulated streaming canvas, interactive scrubber/time display, playback & volume controls, episode indicator

---

## ✨ Features & Interactivity

1. **Who's Watching? (Profile Selection)**
   - Displays all 4 profiles (Profile 1, Profile 2, Profile 3, Kids).
   - "Manage Profiles" mode allows renaming and editing profiles.
   - Smooth navigation into the main browse catalog.

2. **Home & Navigation**
   - **Navbar**: Brand LOGO, navigation tabs (`Home`, `TV Shows`, `Movies`, `New & Popular`, `My List`).
   - **Real-Time Search**: Expandable search bar with live filtering across the movie database.
   - **Notification Dropdown**: Popover notification center.
   - **Profile Switcher**: Quick menu to switch profiles at any time.

3. **Hero Billboard**
   - Featured title showcase with rating badges, release year, season count, and synopsis.
   - Primary `▶ Play` button directly launching the video player.
   - `ⓘ More Info` button opening the Title Details modal.

4. **Catalog Rows & Cards**
   - Horizontal scrolling rows with left/right scroll arrows.
   - Quick card hover actions (`Play`, `Add to My List`, `More Info`).
   - Dynamic progress indicators on "Continue Watching" cards.

5. **Title Details Modal**
   - Backdrop overlay with modal window matching Figma dimensions (`850px` width).
   - Full synopsis, ratings, and cast/genre metadata.
   - Favorite / Like (❤️) and My List (➕ / ✔️) toggle state management.
   - Episode guide with thumbnails, duration, and direct play links.

6. **Full-Featured Video Player**
   - Top `← Back to Browse` navigation.
   - Center play/pause overlay.
   - Interactive timeline scrubber with live time calculation (`mm:ss / mm:ss`).
   - Transport controls: Play/Pause, Rewind 10s, Fast Forward 10s, Volume & Mute toggle, Fullscreen toggle.

7. **Dual-Theme Mode (Wireframe & Dark Cinema)**
   - Built with the exact grayscale palette (`#f5f5f5`, `#d9d9d9`, `#8c8c8c`, `#212121`, `white`) from the Figma wireframe.
   - Floating theme switcher in top corner allows toggling between **📐 Wireframe** and **🎬 Dark Cinema** themes.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/Pushkar-Shahi/WEBDEV_NETFLIX.git
cd WEBDEV_NETFLIX

# Install dependencies
npm install

# Start development server
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

---

## 🛠️ Tech Stack
- **Framework:** React 18
- **Bundler:** Vite 6
- **Icons:** Lucide React
- **Styling:** CSS3 Design Tokens & Variables (Wireframe & Dark modes)
- **Design Origin:** Figma MCP Design-to-Code
