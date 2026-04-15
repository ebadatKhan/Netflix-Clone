# Netflix Clone

A modern, responsive Netflix-inspired web application built with React. Features a dark theme with Netflix red accents, real movie posters, and interactive UI components.

## Features

✨ **Complete UI Components**
- Modern dark theme with Netflix red (#E50914) accents
- Responsive design that works on all devices
- Smooth animations and hover effects

📱 **Tabs & Navigation**
- Home - Featured content and trending
- Movies - Complete movie catalog with search
- TV Shows - TV series collection with filtering
- Trending - Current trending movies and shows
- My List - Save your favorite content (client-side storage)

🎬 **Interactive Elements**
- **Play Button** - Ready for video implementation
- **My List Button** - Add/remove movies from your personal list
- **More Info Button** - View detailed information in modal
- **Search Bar** - Filter movies and shows by title or genre
- **Horizontal Scroll** - Beautiful carousel with arrow navigation
- **Hover Zoom** - Cards expand smoothly on hover

🎨 **Design Features**
- Large hero banner with featured content
- Horizontal scrolling poster rows
- Movie cards with rating display
- Modal popup with full details
- Sticky navigation bar
- Dark background with gradient overlays
- Smooth transitions and animations

## Project Structure

```
netflix-clone/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Modal.jsx
│   │   ├── MovieCard.jsx
│   │   ├── MovieRow.jsx
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   └── Tabs.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Movies.jsx
│   │   ├── MyList.jsx
│   │   ├── Trending.jsx
│   │   └── TVShows.jsx
│   ├── data/
│   │   ├── movies.js (Real poster URLs)
│   │   ├── trending.js
│   │   └── tvShows.js
│   ├── styles/
│   │   ├── App.css
│   │   ├── Hero.css
│   │   ├── Modal.css
│   │   ├── MovieRow.css
│   │   ├── Navbar.css
│   │   ├── Responsive.css
│   │   └── SearchBar.css
│   ├── App.jsx
│   └── index.js
├── package.json
├── vite.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone or navigate to the project:**
   ```bash
   cd netflix-clone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

   The app will automatically open at `http://localhost:3000`

4. **Build for production:**
   ```bash
   npm run build
   ```

## How to Use

1. **Browse Content** - Navigate between tabs using the top navbar
2. **Search** - Use the search bar on Movies, TV Shows, and Trending pages
3. **Save Movies** - Click the "+" button or "My List" button to save content
4. **View Details** - Click "More Info" or the movie card to see details in a modal
5. **Scroll** - Use scroll arrows or mouse scroll to explore movie rows

## Technology Stack

- **React 18** - UI library
- **Vite** - Build tool & dev server
- **CSS3** - Styling with animations and responsive design
- **JavaScript ES6+** - Modern JavaScript

## Real Data

All movies and TV shows use real poster image URLs from IMDb, ensuring authentic Netflix-like visuals.

### Movie Data Includes:
- Title
- Poster image
- Description
- Genre
- IMDb rating

### TV Show Data Includes:
- Title
- Poster image
- Description
- Genre
- Number of seasons
- IMDb rating

## Features Ready for Enhancement

- 🎥 Video player integration (use Play button)
- 💾 Backend integration for persistent My List
- 🔐 User authentication system
- 📊 Personalized recommendations engine
- 🌙 Dark/Light theme toggle

## Responsive Design

- **Mobile** - Optimized for screens < 480px
- **Tablet** - Perfect for 480px - 768px
- **Desktop** - Full experience on 768px+
- **Large Screens** - Enhanced layout for 1440px+

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Lazy loading ready
- Smooth scroll behavior
- CSS Grid and Flexbox layouts
- Optimized image display with object-fit
- Minimal re-renders with React hooks

## Frontend-Only

This is a fully functional frontend application that doesn't require a backend. All state is managed client-side using React hooks:
- Tab navigation
- Search filtering
- Modal management
- My List functionality (persisted with localStorage if desired)

## Future Enhancements

1. Add localStorage persistence for My List
2. Implement video player for Play button
3. Add Netflix-style transitions between pages
4. Create user profile system
5. Add recommendation algorithm
6. Implement watch history
7. Add rating system
8. Create curated collections

## License

This project is open source and free to use for learning purposes.

## Contributing

Feel free to fork and submit pull requests for any improvements!

---

**Enjoy your Netflix Clone!** 🎬🍿
