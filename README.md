# Movie Explorer — Portfolio Project

This is a small, portfolio-ready Movie Explorer built with vanilla HTML, CSS, and JavaScript.

Features
- Search any movie (multi-language support via TMDb)
- Fetches rich movie details from TMDb: title, release date, language, genres, runtime, rating, box office (revenue), cast and crew, posters and stills
- Embeds official trailers (YouTube via TMDb results). Optionally enrich trailers using YouTube Data API
- Modern glassmorphism card layout with neon/glow accents and smooth transitions
- Horizontal recommendation scroller
- Responsive layout and dark/light mode toggle

Usage
1. Obtain API keys:
   - TMDb API key: https://www.themoviedb.org/settings/api
   - (Optional) YouTube Data API v3 key: https://console.developers.google.com/apis/library/youtube.googleapis.com
2. Open `js/app.js` and set `CONFIG.TMDB_API_KEY` to your TMDb key. Optionally set `CONFIG.YT_API_KEY`.
3. Open `index.html` in a browser.

Notes for portfolio
- The project is modular (separate `css/styles.css` and `js/app.js`) and fully commented for clarity.
- No external libraries or frameworks are used.

Files
- `index.html` — main UI
- `css/styles.css` — styling and animations
- `js/app.js` — app logic and API integration

Enjoy exploring movies! If you'd like, I can:
- Add an offline cache (service worker)
- Add more refined cast role detection (hero/heroine/villain)
- Create a deployable demo with GitHub Pages setup
# 🎬 Movie Explorer App

A fully professional, portfolio-ready Movie Search Application built with vanilla HTML, CSS, and JavaScript. Features modern glassmorphism design, neon animations, and comprehensive movie data from TMDb API.

## ✨ Features

### Core Functionality
- **Universal Movie Search**: Search movies in any language with real-time suggestions
- **Comprehensive Movie Data**: 
  - Title, release date, language, genres, runtime
  - User ratings with animated circular progress
  - Budget and box office revenue
  - Plot overview and tagline
  
### Rich Media Content
- **Cast & Crew Information**:
  - Hero, heroine, villain, and supporting actors
  - Director, producer, and key crew members
  - Profile images and character names
  
- **Visual Gallery**:
  - High-quality movie posters
  - Backdrop images
  - Still images gallery with lightbox view
  
- **Video Content**:
  - Official trailers embedded from YouTube
  - Multiple video support (teasers, behind-the-scenes)
  - Full-screen playback capability

### User Experience
- **Similar Movies**: Horizontal scrolling recommendations
- **Dark/Light Mode**: Toggle between themes
- **Glassmorphism Design**: Modern frosted glass effect cards
- **Neon Glow Effects**: Smooth hover animations and transitions
- **Fully Responsive**: Mobile, tablet, and desktop optimized
- **Modal Dialogs**: View full cast, all images, and videos

## 🚀 Setup Instructions

### 1. Get TMDb API Key
1. Visit [TMDb Website](https://www.themoviedb.org/)
2. Create a free account
3. Go to Settings → API → Request API Key
4. Choose "Developer" option
5. Fill in the application details
6. Copy your API Key (v3 auth)

### 2. Get YouTube API Key (Optional - for enhanced trailer features)
1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable "YouTube Data API v3"
4. Create credentials (API Key)
5. Copy your API Key

### 3. Configure the App
Open `script.js` and replace the placeholder API keys:

```javascript
const TMDB_API_KEY = 'YOUR_TMDB_API_KEY'; // Replace with your TMDb API key
const YOUTUBE_API_KEY = 'YOUR_YOUTUBE_API_KEY'; // Replace with your YouTube API key
```

### 4. Run the Application
Simply open `index.html` in any modern web browser:
- Double-click `index.html`, or
- Right-click → Open with → Your preferred browser, or
- Use a local server (recommended for development):
  ```bash
  # Using Python
  python -m http.server 8000
  
  # Using Node.js
  npx http-server
  ```

## 📁 Project Structure

```
Movie Search App/
│
├── index.html          # Main HTML structure
├── style.css           # Complete styling with glassmorphism
├── script.js           # All JavaScript functionality
└── README.md           # This file
```

## 🎨 Design Features

### Glassmorphism Effect
- Frosted glass background with backdrop blur
- Semi-transparent cards with border glow
- Layered depth with shadows

### Animations & Transitions
- Smooth hover effects on all interactive elements
- Neon glow on buttons and cards
- Rotating rating circle animation
- Ripple effect on button clicks
- Scale and translate transforms

### Color Scheme
- **Dark Mode**: Deep blue/purple gradient background
- **Light Mode**: Clean white/gray aesthetic
- **Accent Colors**: Cyan (#00d9ff) and Magenta (#ff00ff)
- **Gradient Effects**: Linear gradients on titles and buttons

## 🔧 Technical Details

### APIs Used
- **TMDb API v3**: Movie data, cast, crew, images
- **YouTube Embed**: Trailer playback (no API key needed for embed)

### Browser Compatibility
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

### Responsive Breakpoints
- Desktop: 1400px+
- Tablet: 768px - 1399px
- Mobile: < 768px

## 📱 Usage Guide

1. **Search Movies**: Type movie name in search bar
2. **Select from Suggestions**: Click on any suggestion
3. **View Details**: Scroll through comprehensive movie information
4. **Watch Trailer**: Play embedded YouTube trailer
5. **Explore Cast**: View cast members with photos
6. **Browse Gallery**: Click images for full-screen view
7. **Find Similar**: Click similar movie cards to explore more
8. **Toggle Theme**: Click moon/sun icon for dark/light mode

## 🎯 Key Highlights

- ✅ No external frameworks (Pure vanilla JS)
- ✅ Fully commented code
- ✅ Modular and maintainable structure
- ✅ Portfolio-ready professional design
- ✅ SEO-friendly semantic HTML
- ✅ Accessibility considerations
- ✅ Performance optimized
- ✅ Cross-browser compatible

## 🌟 Advanced Features

### Search Functionality
- Real-time search suggestions (500ms debounce)
- Multi-language support
- Keyboard navigation (Enter to search)
- Click outside to close suggestions

### Data Display
- Formatted currency for budget/revenue
- Human-readable dates
- Runtime in hours and minutes
- Percentage-based rating visualization

### Interactive Elements
- Clickable cast/crew cards
- Expandable image gallery
- Modal dialogs for detailed views
- Horizontal scroll for similar movies
- Smooth scroll to content

## 🔐 Security Notes

- Never commit API keys to public repositories
- Use environment variables in production
- Implement rate limiting for API calls
- Add error handling for failed requests

## 📝 Customization

### Change Colors
Edit CSS variables in `style.css`:
```css
:root {
    --accent-color: #00d9ff;  /* Change accent color */
    --bg-primary: #0a0e27;    /* Change background */
}
```

### Modify Layout
- Adjust grid columns in `.cast-grid`, `.crew-grid`
- Change card sizes in `.similar-card`
- Modify container max-width in `.container`

### Add Features
- Implement user favorites (localStorage)
- Add movie filtering by genre/year
- Create watchlist functionality
- Add social sharing buttons

## 🐛 Troubleshooting

**Movies not loading?**
- Check if API keys are correctly added
- Verify internet connection
- Check browser console for errors

**Images not displaying?**
- Some movies may not have all images
- Placeholder images will show automatically

**Trailer not playing?**
- Some movies may not have trailers
- Check if YouTube is accessible

## 📄 License

This project is free to use for personal and commercial purposes. Attribution appreciated but not required.

## 🤝 Contributing

Feel free to fork, modify, and enhance this project. Suggestions and improvements are welcome!

## 📧 Support

For issues or questions:
- Check TMDb API documentation: https://developers.themoviedb.org/3
- Review browser console for error messages
- Ensure API keys are valid and active

---

**Built with ❤️ using HTML, CSS, and JavaScript**

*Perfect for portfolios, learning projects, and movie enthusiasts!*
