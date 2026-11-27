import React, { useState } from 'react';
import { Play, Info, Plus, Check, Heart } from 'lucide-react';

export default function MovieCard({
  movie,
  onOpenDetails,
  onPlay,
  isInMyList,
  onToggleMyList,
  isLiked,
  onToggleLike,
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="movie-card"
      data-node-id="1:2"
      data-name="Movie Card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        alignItems: 'flex-start',
        position: 'relative',
        flexShrink: 0,
        width: '208px',
        cursor: 'pointer',
        transition: 'transform 0.2s ease',
        transform: isHovered ? 'translateY(-4px)' : 'none',
      }}
    >
      {/* Thumbnail */}
      <div
        data-node-id="1:3"
        data-name="Thumbnail"
        onClick={() => onOpenDetails(movie)}
        style={{
          backgroundColor: isHovered ? 'var(--bg-card-hover)' : 'var(--bg-card)',
          height: '117px',
          width: '208px',
          borderRadius: '4px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          border: isHovered ? '1px solid var(--text-primary)' : '1px solid var(--border-color)',
          transition: 'all 0.2s ease',
          boxShadow: isHovered ? '0 8px 16px rgba(0,0,0,0.12)' : '0 1px 3px rgba(0,0,0,0.05)',
        }}
      >
        <span
          data-node-id="1:4"
          style={{
            fontSize: '12px',
            color: 'var(--text-muted)',
            fontWeight: 500,
          }}
        >
          16:9 thumbnail
        </span>

        {/* Progress bar if continue watching */}
        {movie.progress > 0 && (
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '4px',
              backgroundColor: 'rgba(0,0,0,0.4)',
            }}
          >
            <div
              style={{
                width: `${movie.progress}%`,
                height: '100%',
                backgroundColor: 'var(--accent-red)',
              }}
            />
          </div>
        )}

        {/* Hover overlay icons */}
        {isHovered && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              animation: 'fadeIn 0.15s ease',
            }}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPlay(movie);
              }}
              title="Play"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                color: '#212121',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Play size={14} fill="#212121" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleMyList(movie);
              }}
              title={isInMyList ? 'Remove from My List' : 'Add to My List'}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'rgba(40,40,40,0.85)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {isInMyList ? <Check size={14} color="#50E3C2" /> : <Plus size={14} />}
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetails(movie);
              }}
              title="More Info"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'rgba(40,40,40,0.85)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Info size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Title */}
      <div
        onClick={() => onOpenDetails(movie)}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <p
          data-node-id="1:5"
          style={{
            fontSize: '14px',
            fontWeight: 600,
            color: 'var(--text-primary)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {movie.title}
        </p>

        {isLiked && (
          <Heart size={12} fill="#e50914" color="#e50914" style={{ flexShrink: 0 }} />
        )}
      </div>
    </div>
  );
}
