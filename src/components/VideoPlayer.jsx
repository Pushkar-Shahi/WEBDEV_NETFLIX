import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  SkipForward,
  Layers,
  Subtitles,
} from 'lucide-react';

export default function VideoPlayer({ movie, onBackToBrowse }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(1122); // 18:42 in seconds
  const totalDuration = 3130; // 52:10 in seconds
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const playerRef = useRef(null);
  const timerRef = useRef(null);

  // Playback timer
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => (prev >= totalDuration ? 0 : prev + 1));
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, totalDuration]);

  // Format seconds to mm:ss or hh:mm:ss
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    setCurrentTime(Math.floor(pos * totalDuration));
  };

  const handleRewind = () => {
    setCurrentTime((prev) => Math.max(0, prev - 10));
  };

  const handleForward = () => {
    setCurrentTime((prev) => Math.min(totalDuration, prev + 10));
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      playerRef.current?.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  const progressPercentage = (currentTime / totalDuration) * 100;

  return (
    <div
      ref={playerRef}
      className="video-player-screen animate-fade-in"
      data-node-id="1:163"
      data-name="Video Player"
      style={{
        backgroundColor: '#1f1f1f',
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        color: '#ffffff',
        fontFamily: "'Inter', sans-serif",
        userSelect: 'none',
        overflow: 'hidden',
      }}
      onMouseMove={() => setShowControls(true)}
    >
      {/* Top Bar: Back to Browse */}
      <div
        style={{
          padding: '32px 48px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          zIndex: 10,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.7), transparent)',
        }}
      >
        <button
          data-node-id="1:164"
          onClick={onBackToBrowse}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#ffffff',
            fontSize: '18px',
            fontWeight: 700,
          }}
        >
          <ArrowLeft size={22} />
          <span>Back to Browse</span>
        </button>
      </div>

      {/* Video Canvas / Simulator */}
      <div
        data-node-id="1:165"
        data-name="Video area"
        onClick={() => setIsPlaying(!isPlaying)}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#141414',
          cursor: 'pointer',
        }}
      >
        {/* Subtle animated wireframe backdrop */}
        <div
          style={{
            textAlign: 'center',
            color: '#8c8c8c',
            maxWidth: '600px',
            padding: '20px',
          }}
        >
          <div
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#ffffff',
              marginBottom: '10px',
            }}
          >
            {movie?.title || 'Featured Title'}
          </div>
          <div style={{ fontSize: '14px', marginBottom: '20px' }}>
            Streaming in Full HD • Dolby Atmos 5.1
          </div>
          <div
            style={{
              display: 'inline-block',
              padding: '6px 16px',
              border: '1px dashed #666',
              borderRadius: '6px',
              fontSize: '12px',
            }}
          >
            [Simulated Video Stream Canvas]
          </div>
        </div>

        {/* Center Play/Pause button */}
        {!isPlaying && (
          <div
            data-node-id="1:167"
            data-name="Center play"
            style={{
              position: 'absolute',
              backgroundColor: 'rgba(140, 140, 140, 0.85)',
              width: '90px',
              height: '90px',
              borderRadius: '45px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
              backdropFilter: 'blur(4px)',
            }}
          >
            <Play size={40} fill="#ffffff" color="#ffffff" style={{ marginLeft: '4px' }} />
          </div>
        )}
      </div>

      {/* Bottom Controls Bar */}
      <div
        style={{
          padding: '24px 48px 36px',
          zIndex: 10,
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 60%, transparent)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        {/* Progress Track (Scrubber) */}
        <div
          data-node-id="1:169"
          data-name="Progress track"
          onClick={handleSeek}
          style={{
            position: 'relative',
            height: '8px',
            backgroundColor: '#8c8c8c',
            borderRadius: '4px',
            cursor: 'pointer',
            width: '100%',
          }}
        >
          {/* Progress filled */}
          <div
            data-node-id="1:170"
            data-name="Progress filled"
            style={{
              height: '100%',
              width: `${progressPercentage}%`,
              backgroundColor: '#ffffff',
              borderRadius: '4px',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                right: '-6px',
                top: '-4px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                backgroundColor: '#e50914',
                boxShadow: '0 0 8px rgba(0,0,0,0.5)',
              }}
            />
          </div>
        </div>

        {/* Timestamp */}
        <div
          data-node-id="1:171"
          style={{
            fontSize: '14px',
            color: '#ffffff',
            fontWeight: 500,
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>{formatTime(currentTime)} / {formatTime(totalDuration)}</span>
        </div>

        {/* Controls Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '8px',
          }}
        >
          {/* Left Controls */}
          <div
            data-node-id="1:172"
            data-name="Controls"
            style={{ display: 'flex', alignItems: 'center', gap: '28px' }}
          >
            {/* Play / Pause */}
            <button
              data-node-id="1:173"
              onClick={() => setIsPlaying(!isPlaying)}
              title={isPlaying ? 'Pause' : 'Play'}
              style={{ color: '#ffffff' }}
            >
              {isPlaying ? <Pause size={22} fill="#ffffff" /> : <Play size={22} fill="#ffffff" />}
            </button>

            {/* Rewind 10 */}
            <button
              data-node-id="1:174"
              onClick={handleRewind}
              title="Rewind 10s"
              style={{ color: '#ffffff', display: 'flex', alignItems: 'center', gap: '2px', fontSize: '13px', fontWeight: 600 }}
            >
              <RotateCcw size={18} />
              <span>10</span>
            </button>

            {/* Forward 10 */}
            <button
              data-node-id="1:175"
              onClick={handleForward}
              title="Forward 10s"
              style={{ color: '#ffffff', display: 'flex', alignItems: 'center', gap: '2px', fontSize: '13px', fontWeight: 600 }}
            >
              <RotateCw size={18} />
              <span>10</span>
            </button>

            {/* Volume */}
            <button
              data-node-id="1:176"
              onClick={() => setIsMuted(!isMuted)}
              title={isMuted ? 'Unmute' : 'Mute'}
              style={{ color: '#ffffff' }}
            >
              {isMuted ? <VolumeX size={22} /> : <Volume2 size={22} />}
            </button>
          </div>

          {/* Center Title Display */}
          <div
            data-node-id="1:177"
            style={{
              fontSize: '16px',
              fontWeight: 700,
              color: '#ffffff',
              textAlign: 'center',
            }}
          >
            {movie?.title || 'Featured Title'} S1:E3 “Episode title”
          </div>

          {/* Right Controls */}
          <div
            data-node-id="1:178"
            data-name="Controls Right"
            style={{ display: 'flex', alignItems: 'center', gap: '24px' }}
          >
            <button
              data-node-id="1:179"
              onClick={() => setCurrentTime(0)}
              title="Next Episode"
              style={{
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '14px',
              }}
            >
              <span>Next Ep</span>
              <SkipForward size={16} />
            </button>

            <button
              data-node-id="1:180"
              title="Episodes"
              style={{
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '14px',
              }}
            >
              <Layers size={16} />
              <span>Episodes</span>
            </button>

            <button
              data-node-id="1:181"
              title="Subtitles"
              style={{
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '14px',
              }}
            >
              <Subtitles size={16} />
              <span>Subtitles</span>
            </button>

            <button
              data-node-id="1:182"
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
              style={{ color: '#ffffff' }}
            >
              {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
