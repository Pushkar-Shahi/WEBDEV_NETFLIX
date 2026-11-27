import React from 'react';
import { Play, Info } from 'lucide-react';

export default function HeroBillboard({ show, onPlay, onMoreInfo }) {
  return (
    <div
      className="hero-billboard"
      data-node-id="1:21"
      data-name="Hero Billboard"
      style={{
        backgroundColor: 'var(--bg-card)',
        height: '520px',
        width: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 48px',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      {/* Background illustration / Wireframe watermark */}
      <div
        data-node-id="1:22"
        data-name="Hero billboard image"
        style={{
          position: 'absolute',
          right: '80px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--text-muted)',
          fontSize: '18px',
          fontWeight: 500,
          opacity: 0.6,
          userSelect: 'none',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            width: '280px',
            height: '180px',
            border: '2px dashed var(--text-muted)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            background: 'rgba(255,255,255,0.2)',
          }}
        >
          [Hero billboard image placeholder]
        </div>
        <span>Hero billboard image</span>
      </div>

      {/* Hero Content */}
      <div style={{ maxWidth: '620px', zIndex: 2 }}>
        {/* Title */}
        <h1
          data-node-id="1:23"
          data-name="Featured Title"
          style={{
            fontSize: '56px',
            fontWeight: 800,
            color: 'var(--text-primary)',
            lineHeight: 1.1,
            marginBottom: '12px',
            letterSpacing: '-1px',
          }}
        >
          {show.title}
        </h1>

        {/* Tags / Rating */}
        <p
          data-node-id="1:24"
          style={{
            fontSize: '14px',
            fontWeight: 500,
            color: 'var(--text-primary)',
            marginBottom: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span
            style={{
              border: '1px solid var(--text-primary)',
              padding: '1px 6px',
              borderRadius: '2px',
              fontSize: '12px',
              fontWeight: 700,
            }}
          >
            Rated {show.rating}
          </span>
          <span>•</span>
          <span>{show.year}</span>
          <span>•</span>
          <span>{show.seasons}</span>
          <span>•</span>
          <span>{show.category}</span>
        </p>

        {/* Synopsis */}
        <p
          data-node-id="1:25"
          style={{
            fontSize: '16px',
            color: 'var(--text-primary)',
            lineHeight: 1.5,
            marginBottom: '28px',
            opacity: 0.9,
          }}
        >
          {show.synopsis}
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Play Button */}
          <button
            data-node-id="1:26"
            data-name="Button/▶  Play"
            onClick={onPlay}
            style={{
              backgroundColor: 'var(--btn-primary-bg)',
              color: 'var(--btn-primary-text)',
              padding: '12px 28px',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
            }}
          >
            <Play size={18} fill="currentColor" />
            <span data-node-id="1:27">Play</span>
          </button>

          {/* More Info Button */}
          <button
            data-node-id="1:28"
            data-name="Button/ⓘ  More Info"
            onClick={onMoreInfo}
            style={{
              backgroundColor: 'var(--btn-secondary-bg)',
              color: 'var(--btn-secondary-text)',
              padding: '12px 28px',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
            }}
          >
            <Info size={18} />
            <span data-node-id="1:29">More Info</span>
          </button>
        </div>
      </div>
    </div>
  );
}
