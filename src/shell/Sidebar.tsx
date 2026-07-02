import React, { useState } from 'react';
import { useAppStore } from '../state/appStore';
import './Sidebar.css';

const NAV_ITEMS = [
  { id: 'home',     icon: '⌂',  label: 'Home' },
  { id: 'library',  icon: '📚', label: 'Library' },
  { id: 'reader',   icon: '📖', label: 'Reader' },
  { id: 'settings', icon: '⚙️', label: 'Settings' },
];

export function Sidebar() {
  const { activePanel, setActivePanel, favoriteSites } = useAppStore();
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      className={`sidebar ${expanded ? 'sidebar--expanded' : ''}`}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      {/* Logo */}
      <div className="sidebar-logo">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="MBrowser">
          <rect width="28" height="28" rx="8" fill="var(--color-primary)" />
          <text x="5" y="20" fontSize="16" fontWeight="bold" fill="white" fontFamily="Inter">M</text>
        </svg>
        {expanded && <span className="sidebar-logo-text">MBrowser</span>}
      </div>

      {/* Nav items */}
      <nav className="sidebar-nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`sidebar-item ${activePanel === item.id ? 'sidebar-item--active' : ''}`}
            onClick={() => setActivePanel(item.id as any)}
            aria-label={item.label}
          >
            <span className="sidebar-item-icon">{item.icon}</span>
            {expanded && <span className="sidebar-item-label">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Favorite manga sites */}
      {favoriteSites.length > 0 && (
        <div className="sidebar-favorites">
          <div className="sidebar-divider" />
          {favoriteSites.map(site => (
            <button
              key={site.id}
              className="sidebar-item sidebar-favorite"
              aria-label={site.name}
              title={site.name}
            >
              <span className="sidebar-item-icon">🔖</span>
              {expanded && <span className="sidebar-item-label">{site.name}</span>}
            </button>
          ))}
        </div>
      )}

      {/* Bottom spacer */}
      <div className="sidebar-spacer" />
    </aside>
  );
}
