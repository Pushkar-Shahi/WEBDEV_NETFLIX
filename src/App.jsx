import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroBillboard from './components/HeroBillboard';
import MovieRow from './components/MovieRow';
import ProfileSelect from './components/ProfileSelect';
import TitleDetailsModal from './components/TitleDetailsModal';
import VideoPlayer from './components/VideoPlayer';
import { PROFILES, FEATURED_SHOW, MOVIE_ROWS } from './data/mockData';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home'); // 'profile' | 'home' | 'player'
  const [currentProfile, setCurrentProfile] = useState(PROFILES[0]);
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [playingMovie, setPlayingMovie] = useState(null);
  const [myList, setMyList] = useState(['m1', 'm7']);
  const [likedList, setLikedList] = useState(['m1', 'featured-1']);
  const [theme, setTheme] = useState('light'); // 'light' (wireframe default) | 'dark' (cinematic)

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  const handleToggleMyList = (movie) => {
    setMyList((prev) =>
      prev.includes(movie.id) ? prev.filter((id) => id !== movie.id) : [...prev, movie.id]
    );
  };

  const handleToggleLike = (movie) => {
    setLikedList((prev) =>
      prev.includes(movie.id) ? prev.filter((id) => id !== movie.id) : [...prev, movie.id]
    );
  };

  const handlePlay = (movie = FEATURED_SHOW) => {
    setPlayingMovie(movie);
    setCurrentScreen('player');
  };

  const handleOpenDetails = (movie) => {
    setSelectedMovie(movie);
  };

  // Filter movies if on "My List" or search query active
  const filteredRows = MOVIE_ROWS.map((row) => {
    let movies = row.movies;

    if (activeTab === 'mylist') {
      movies = movies.filter((m) => myList.includes(m.id));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      movies = movies.filter((m) => m.title.toLowerCase().includes(q));
    }

    return { ...row, movies };
  });

  return (
    <div className="app-container" style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Visual Mode Switcher (Wireframe vs Dark Theme) */}
      <div className="mode-toggle-banner">
        <span>Theme: {theme === 'light' ? '📐 Wireframe' : '🎬 Dark Cinema'}</span>
        <button className="mode-toggle-btn" onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'Dark' : 'Wireframe'}
        </button>
      </div>

      {/* Screen 1: Profile Select */}
      {currentScreen === 'profile' && (
        <ProfileSelect
          onSelectProfile={(profile) => {
            setCurrentProfile(profile);
            setCurrentScreen('home');
          }}
        />
      )}

      {/* Screen 2: Home / Browse Screen */}
      {currentScreen === 'home' && (
        <div className="home-screen" data-node-id="1:6" data-name="Home">
          <Navbar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            currentProfile={currentProfile}
            onSwitchProfile={() => setCurrentScreen('profile')}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            myListCount={myList.length}
          />

          {/* Hero Billboard */}
          {activeTab !== 'mylist' && !searchQuery.trim() && (
            <HeroBillboard
              show={FEATURED_SHOW}
              onPlay={() => handlePlay(FEATURED_SHOW)}
              onMoreInfo={() => setSelectedMovie(FEATURED_SHOW)}
            />
          )}

          {/* Search or tab banner */}
          {(searchQuery.trim() || activeTab === 'mylist') && (
            <div style={{ padding: '32px 48px 0' }}>
              <h2 style={{ fontSize: '28px', fontWeight: 800 }}>
                {searchQuery.trim() ? `Search results for "${searchQuery}"` : 'My List'}
              </h2>
            </div>
          )}

          {/* Rows */}
          <div style={{ marginTop: activeTab === 'mylist' || searchQuery.trim() ? '24px' : '32px' }}>
            {filteredRows.map((row) => {
              if (row.movies.length === 0 && (activeTab === 'mylist' || searchQuery.trim())) {
                return null;
              }
              return (
                <MovieRow
                  key={row.id}
                  row={row}
                  onOpenDetails={handleOpenDetails}
                  onPlay={handlePlay}
                  myList={myList}
                  onToggleMyList={handleToggleMyList}
                  likedList={likedList}
                  onToggleLike={handleToggleLike}
                />
              );
            })}
          </div>

          {/* Empty state for My List or Search */}
          {activeTab === 'mylist' && myList.length === 0 && (
            <div
              style={{
                textAlign: 'center',
                padding: '80px 20px',
                color: 'var(--text-muted)',
              }}
            >
              <h3 style={{ fontSize: '20px', marginBottom: '8px', color: 'var(--text-primary)' }}>
                Your list is empty
              </h3>
              <p>Add shows and movies by clicking the '+' icon on any card.</p>
            </div>
          )}

          {/* Title Details Modal */}
          {selectedMovie && (
            <TitleDetailsModal
              movie={selectedMovie}
              onClose={() => setSelectedMovie(null)}
              onPlay={(m) => {
                setSelectedMovie(null);
                handlePlay(m);
              }}
              isInMyList={myList.includes(selectedMovie.id)}
              onToggleMyList={handleToggleMyList}
              isLiked={likedList.includes(selectedMovie.id)}
              onToggleLike={handleToggleLike}
            />
          )}
        </div>
      )}

      {/* Screen 3: Video Player */}
      {currentScreen === 'player' && (
        <VideoPlayer
          movie={playingMovie}
          onBackToBrowse={() => setCurrentScreen('home')}
        />
      )}
    </div>
  );
}
