import React from 'react';
import { Play, Plus, Check, Heart, X } from 'lucide-react';
import { FEATURED_SHOW } from '../data/mockData';

export default function TitleDetailsModal({
  movie,
  onClose,
  onPlay,
  isInMyList,
  onToggleMyList,
  isLiked,
  onToggleLike,
}) {
  const show = { ...FEATURED_SHOW, title: movie?.title || FEATURED_SHOW.title };

  return (
    <div
      className="modal-backdrop"
      data-node-id="1:131"
      data-name="Title Details Modal"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'var(--bg-overlay)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px',
        overflowY: 'auto',
      }}
    >
      {/* Modal Container */}
      <div
        className="modal-content animate-modal-pop"
        data-node-id="1:132"
        data-name="Modal"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--bg-modal)',
          width: '850px',
          maxWidth: '100%',
          borderRadius: '8px',
          overflow: 'hidden',
          position: 'relative',
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
          border: '1px solid var(--border-color)',
        }}
      >
        {/* Trailer / Backdrop Header */}
        <div
          data-node-id="1:133"
          data-name="Trailer / backdrop"
          style={{
            backgroundColor: 'var(--bg-card)',
            height: '380px',
            width: '100%',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderBottom: '1px solid var(--border-color)',
          }}
        >
          <span
            data-node-id="1:134"
            style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              fontWeight: 500,
            }}
          >
            Trailer / backdrop image
          </span>

          {/* Close button */}
          <button
            data-node-id="1:135"
            data-name="Close"
            onClick={onClose}
            title="Close"
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              backgroundColor: '#212121',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
            }}
          >
            <span data-node-id="1:136" style={{ fontSize: '16px', lineHeight: 1 }}>
              ✕
            </span>
          </button>

          {/* Banner bottom gradient for contrast */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '80px',
              background: 'linear-gradient(to top, var(--bg-modal), transparent)',
            }}
          />
        </div>

        {/* Modal Body */}
        <div style={{ padding: '0 40px 40px', position: 'relative' }}>
          {/* Title */}
          <h2
            data-node-id="1:137"
            style={{
              fontSize: '40px',
              fontWeight: 800,
              color: 'var(--text-primary)',
              marginTop: '-40px',
              marginBottom: '16px',
              position: 'relative',
              zIndex: 2,
            }}
          >
            {show.title}
          </h2>

          {/* Action Buttons: Play, Add to list, Like */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
            <button
              data-node-id="1:138"
              data-name="Button/▶  Play"
              onClick={() => onPlay(show)}
              style={{
                backgroundColor: 'var(--btn-primary-bg)',
                color: 'var(--btn-primary-text)',
                padding: '10px 24px',
                borderRadius: '4px',
                fontSize: '15px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
              }}
            >
              <Play size={16} fill="currentColor" />
              <span data-node-id="1:139">Play</span>
            </button>

            {/* Add to list */}
            <button
              data-node-id="1:140"
              data-name="Add to list"
              onClick={() => onToggleMyList(movie || show)}
              title={isInMyList ? 'Remove from My List' : 'Add to My List'}
              style={{
                backgroundColor: 'var(--bg-card)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
              }}
            >
              {isInMyList ? <Check size={18} color="#50E3C2" /> : <Plus size={20} />}
            </button>

            {/* Like */}
            <button
              data-node-id="1:142"
              data-name="Like"
              onClick={() => onToggleLike(movie || show)}
              title={isLiked ? 'Unlike' : 'Like'}
              style={{
                backgroundColor: 'var(--bg-card)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isLiked ? '#e50914' : 'var(--text-primary)',
                border: '1px solid var(--border-color)',
              }}
            >
              <Heart size={18} fill={isLiked ? '#e50914' : 'none'} />
            </button>
          </div>

          {/* Metadata line */}
          <p
            data-node-id="1:144"
            style={{
              fontSize: '14px',
              fontWeight: 500,
              color: 'var(--text-primary)',
              marginBottom: '16px',
            }}
          >
            {show.year} • {show.rating} • {show.seasons} • {show.badge}
          </p>

          {/* Synopsis & Cast split */}
          <div style={{ display: 'flex', gap: '32px', marginBottom: '36px' }}>
            {/* Synopsis */}
            <p
              data-node-id="1:145"
              style={{
                flex: 1,
                fontSize: '15px',
                lineHeight: 1.5,
                color: 'var(--text-primary)',
              }}
            >
              {show.synopsis}
            </p>

            {/* Cast & Genres */}
            <div
              data-node-id="1:146"
              style={{
                width: '240px',
                fontSize: '13px',
                color: 'var(--text-muted)',
                lineHeight: 1.5,
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Cast:</strong> {show.cast}
              </div>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Genres:</strong> {show.genres}
              </div>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>This show is:</strong> {show.tags}
              </div>
            </div>
          </div>

          {/* Episodes Section */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
            <h3
              data-node-id="1:147"
              style={{
                fontSize: '20px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '16px',
              }}
            >
              Episodes
            </h3>

            {/* Episode List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {show.episodes.map((ep, idx) => {
                const numNodeId = idx === 0 ? '1:148' : idx === 1 ? '1:153' : '1:158';
                const thumbNodeId = idx === 0 ? '1:149' : idx === 1 ? '1:154' : '1:159';
                const titleNodeId = idx === 0 ? '1:150' : idx === 1 ? '1:155' : '1:160';
                const descNodeId = idx === 0 ? '1:151' : idx === 1 ? '1:156' : '1:161';
                const durNodeId = idx === 0 ? '1:152' : idx === 1 ? '1:157' : '1:162';

                return (
                  <div
                    key={ep.id}
                    onClick={() => onPlay({ ...show, currentEpisode: ep })}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '20px',
                      padding: '12px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      transition: 'background-color 0.2s ease',
                      backgroundColor: 'transparent',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-card)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    {/* Number */}
                    <span
                      data-node-id={numNodeId}
                      style={{
                        fontSize: '20px',
                        fontWeight: 700,
                        color: 'var(--text-muted)',
                        width: '24px',
                        textAlign: 'center',
                      }}
                    >
                      {ep.number}
                    </span>

                    {/* Thumbnail */}
                    <div
                      data-node-id={thumbNodeId}
                      data-name="Ep thumb"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        width: '110px',
                        height: '62px',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      <Play size={16} color="var(--text-muted)" />
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1 }}>
                      <p
                        data-node-id={titleNodeId}
                        style={{
                          fontSize: '15px',
                          fontWeight: 700,
                          color: 'var(--text-primary)',
                          marginBottom: '4px',
                        }}
                      >
                        {ep.title}
                      </p>
                      <p
                        data-node-id={descNodeId}
                        style={{
                          fontSize: '13px',
                          color: 'var(--text-muted)',
                          lineHeight: 1.4,
                        }}
                      >
                        {ep.description}
                      </p>
                    </div>

                    {/* Duration */}
                    <span
                      data-node-id={durNodeId}
                      style={{
                        fontSize: '13px',
                        color: 'var(--text-muted)',
                        fontWeight: 500,
                      }}
                    >
                      {ep.duration}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
