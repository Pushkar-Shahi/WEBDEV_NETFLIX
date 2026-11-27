import React, { useRef } from 'react';
import MovieCard from './MovieCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function MovieRow({
  row,
  onOpenDetails,
  onPlay,
  myList,
  onToggleMyList,
  likedList,
  onToggleLike,
}) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -680 : 680;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div
      className="movie-row"
      data-node-id={row.id === 'row-trending' ? '1:30' : row.id === 'row-continue' ? '1:57' : '1:84'}
      data-name={`Row/${row.title}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        paddingLeft: '48px',
        position: 'relative',
        marginBottom: '16px',
      }}
    >
      {/* Row Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: '48px' }}>
        <h2
          data-node-id={row.id === 'row-trending' ? '1:31' : row.id === 'row-continue' ? '1:58' : '1:85'}
          style={{
            fontSize: '20px',
            fontWeight: 700,
            color: 'var(--text-primary)',
          }}
        >
          {row.title}
        </h2>

        {/* Scroll arrows */}
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            onClick={() => scroll('left')}
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => scroll('right')}
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Card Strip */}
      <div
        ref={scrollRef}
        data-node-id={row.id === 'row-trending' ? '1:32' : row.id === 'row-continue' ? '1:59' : '1:86'}
        data-name="Card Strip"
        style={{
          display: 'flex',
          gap: '12px',
          overflowX: 'auto',
          paddingRight: '48px',
          paddingBottom: '8px',
          scrollBehavior: 'smooth',
          scrollbarWidth: 'none', // hide on firefox
        }}
      >
        {row.movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onOpenDetails={onOpenDetails}
            onPlay={onPlay}
            isInMyList={myList.includes(movie.id)}
            onToggleMyList={onToggleMyList}
            isLiked={likedList.includes(movie.id)}
            onToggleLike={onToggleLike}
          />
        ))}
      </div>
    </div>
  );
}
