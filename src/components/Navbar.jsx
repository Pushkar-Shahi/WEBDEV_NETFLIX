import React, { useState } from 'react';
import { Search, Bell, X, Check } from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  onSwitchProfile,
  currentProfile,
  searchQuery,
  setSearchQuery,
  myListCount = 0,
}) {
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'tv', label: 'TV Shows' },
    { id: 'movies', label: 'Movies' },
    { id: 'new', label: 'New & Popular' },
    { id: 'mylist', label: `My List ${myListCount > 0 ? `(${myListCount})` : ''}` },
  ];

  return (
    <nav
      className="navbar"
      data-node-id="1:7"
      data-name="Navbar"
      style={{
        backgroundColor: 'var(--bg-navbar)',
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        height: '68px',
        padding: '0 48px',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
        borderBottom: '1px solid var(--border-color)',
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
      }}
    >
      {/* LOGO */}
      <div
        data-node-id="1:8"
        data-name="LOGO"
        onClick={() => setActiveTab('home')}
        style={{
          fontFamily: "'Bebas Neue', 'Inter', sans-serif",
          fontSize: '32px',
          letterSpacing: '1px',
          fontWeight: 800,
          color: 'var(--text-primary)',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        LOGO
      </div>

      {/* Navigation links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {navLinks.map((link) => {
          const isActive = activeTab === link.id;
          return (
            <button
              key={link.id}
              onClick={() => setActiveTab(link.id)}
              style={{
                fontSize: '14px',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                position: 'relative',
                padding: '4px 0',
                borderBottom: isActive ? '2px solid var(--text-primary)' : '2px solid transparent',
              }}
            >
              {link.label}
            </button>
          );
        })}
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} data-node-id="1:14" data-name="Spacer" />

      {/* Right controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Search */}
        <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
          {showSearchInput ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: 'var(--bg-card)',
                borderRadius: '16px',
                padding: '4px 12px',
                gap: '8px',
                animation: 'fadeIn 0.2s ease',
              }}
            >
              <Search size={14} color="var(--text-muted)" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search titles..."
                autoFocus
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                  outline: 'none',
                  width: '160px',
                }}
              />
              <button
                onClick={() => {
                  setSearchQuery('');
                  setShowSearchInput(false);
                }}
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <X size={14} color="var(--text-muted)" />
              </button>
            </div>
          ) : (
            <div
              data-node-id="1:15"
              data-name="Search icon"
              onClick={() => setShowSearchInput(true)}
              title="Search"
              style={{
                backgroundColor: 'var(--bg-card)',
                width: '32px',
                height: '32px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '13px',
              }}
            >
              🔍
            </div>
          )}
        </div>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <div
            data-node-id="1:17"
            data-name="Notifications icon"
            onClick={() => setShowNotifications(!showNotifications)}
            title="Notifications"
            style={{
              backgroundColor: 'var(--bg-card)',
              width: '32px',
              height: '32px',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '13px',
            }}
          >
            🔔
          </div>

          {showNotifications && (
            <div
              style={{
                position: 'absolute',
                top: '42px',
                right: 0,
                width: '280px',
                backgroundColor: 'var(--bg-modal)',
                borderRadius: '8px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                padding: '16px',
                border: '1px solid var(--border-color)',
                zIndex: 100,
                animation: 'fadeIn 0.2s ease',
              }}
            >
              <h4 style={{ fontSize: '14px', marginBottom: '12px', fontWeight: 700 }}>Notifications</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>New Arrival:</strong> Season 3 of Featured Title is now streaming!
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Top 10:</strong> Check out the latest trending thrillers today.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar */}
        <div style={{ position: 'relative' }}>
          <div
            data-node-id="1:19"
            data-name="Profile avatar"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            title={`Signed in as ${currentProfile?.name || 'User'}`}
            style={{
              backgroundColor: currentProfile?.avatarColor || 'var(--btn-secondary-bg)',
              width: '32px',
              height: '32px',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#ffffff',
              fontSize: '15px',
              fontWeight: 700,
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            }}
          >
            {currentProfile?.icon || '👤'}
          </div>

          {showProfileMenu && (
            <div
              style={{
                position: 'absolute',
                top: '42px',
                right: 0,
                width: '200px',
                backgroundColor: 'var(--bg-modal)',
                borderRadius: '8px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                padding: '12px',
                border: '1px solid var(--border-color)',
                zIndex: 100,
                animation: 'fadeIn 0.2s ease',
              }}
            >
              <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '8px' }}>
                {currentProfile?.name || 'Current Profile'}
              </div>
              <button
                onClick={() => {
                  setShowProfileMenu(false);
                  onSwitchProfile();
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '8px',
                  borderRadius: '4px',
                  fontSize: '13px',
                  color: 'var(--text-primary)',
                  backgroundColor: 'var(--bg-card)',
                  fontWeight: 600,
                }}
              >
                Switch Profiles
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
