import React, { useState } from 'react';
import { PROFILES } from '../data/mockData';

export default function ProfileSelect({ onSelectProfile }) {
  const [isManaging, setIsManaging] = useState(false);
  const [profiles, setProfiles] = useState(PROFILES);

  const handleProfileClick = (profile) => {
    if (isManaging) {
      const newName = prompt('Edit profile name:', profile.name);
      if (newName && newName.trim()) {
        setProfiles((prev) =>
          prev.map((p) => (p.id === profile.id ? { ...p, name: newName.trim() } : p))
        );
      }
    } else {
      onSelectProfile(profile);
    }
  };

  return (
    <div
      className="profile-select-screen animate-fade-in"
      data-node-id="1:111"
      data-name="Profile Select"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
      }}
    >
      {/* Title */}
      <h1
        data-node-id="1:112"
        style={{
          fontSize: '44px',
          fontWeight: 800,
          color: 'var(--text-primary)',
          marginBottom: '54px',
          letterSpacing: '-0.5px',
          textAlign: 'center',
        }}
      >
        {isManaging ? 'Manage Profiles' : "Who's watching?"}
      </h1>

      {/* Profiles Grid */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '32px',
          justifyContent: 'center',
          alignItems: 'center',
          maxWidth: '960px',
          marginBottom: '60px',
        }}
      >
        {profiles.map((profile, index) => {
          const nodeId = index === 0 ? '1:113' : index === 1 ? '1:117' : index === 2 ? '1:121' : '1:125';
          const avatarNodeId = index === 0 ? '1:114' : index === 1 ? '1:118' : index === 2 ? '1:122' : '1:126';
          const textNodeId = index === 0 ? '1:116' : index === 1 ? '1:120' : index === 2 ? '1:124' : '1:128';

          return (
            <div
              key={profile.id}
              data-node-id={nodeId}
              data-name={`Profile/${profile.name}`}
              onClick={() => handleProfileClick(profile)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '14px',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              {/* Avatar Box */}
              <div
                data-node-id={avatarNodeId}
                data-name="Avatar"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  width: '160px',
                  height: '160px',
                  borderRadius: '6px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  border: isManaging ? '2px dashed var(--accent-red)' : '2px solid transparent',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                }}
              >
                <span style={{ fontSize: '48px', marginBottom: '8px' }}>{profile.icon}</span>
                <span
                  style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    fontWeight: 500,
                  }}
                >
                  {isManaging ? '✎ Edit' : 'avatar'}
                </span>
              </div>

              {/* Profile Name */}
              <p
                data-node-id={textNodeId}
                style={{
                  fontSize: '18px',
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                  textAlign: 'center',
                }}
              >
                {profile.name}
              </p>
            </div>
          );
        })}
      </div>

      {/* Manage Profiles Button */}
      <button
        data-node-id="1:129"
        data-name="Button/Manage Profiles"
        onClick={() => setIsManaging(!isManaging)}
        style={{
          backgroundColor: isManaging ? 'var(--btn-primary-bg)' : 'var(--btn-secondary-bg)',
          color: '#ffffff',
          padding: '10px 24px',
          borderRadius: '4px',
          fontSize: '15px',
          fontWeight: 700,
          boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
        }}
      >
        <span data-node-id="1:130">{isManaging ? 'Done' : 'Manage Profiles'}</span>
      </button>
    </div>
  );
}
