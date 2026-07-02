import React, { useState } from 'react';
import { useAppStore } from '../state/appStore';
import { detectAdapter } from '../adapters/registry';
import './TopBar.css';

interface TopBarProps {
  onThemeToggle: () => void;
}

export function TopBar({ onThemeToggle }: TopBarProps) {
  const { currentUrl, setCurrentUrl, setReaderOpen, theme, privacyEnabled, setPrivacyEnabled } = useAppStore();
  const [inputValue, setInputValue] = useState(currentUrl);
  const adapter = detectAdapter(currentUrl);

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    let url = inputValue.trim();
    if (!url.startsWith('http')) url = 'https://' + url;
    setCurrentUrl(url);
  };

  return (
    <header className="topbar">
      {/* Back/forward */}
      <div className="topbar-nav">
        <button className="topbar-btn" aria-label="Go back" onClick={() => history.back()}>‹</button>
        <button className="topbar-btn" aria-label="Go forward" onClick={() => history.forward()}>›</button>
        <button className="topbar-btn" aria-label="Reload">↻</button>
      </div>

      {/* URL bar */}
      <form className="topbar-urlbar" onSubmit={handleNavigate}>
        <div className="topbar-secure">🔒</div>
        <input
          className="topbar-input"
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onFocus={e => e.target.select()}
          placeholder="Search or enter address…"
          aria-label="Address bar"
        />
      </form>

      {/* Right controls */}
      <div className="topbar-actions">
        {/* Reader mode button — shows if current site has an adapter */}
        {adapter && (
          <button
            className="topbar-btn topbar-btn--reader"
            onClick={() => setReaderOpen(true)}
            title={`Open Manga Reader (${adapter.name})`}
          >
            📖
          </button>
        )}

        {/* Privacy / shields toggle */}
        <button
          className={`topbar-btn ${privacyEnabled ? 'topbar-btn--active' : ''}`}
          onClick={() => setPrivacyEnabled(!privacyEnabled)}
          title={privacyEnabled ? 'Shields ON' : 'Shields OFF'}
          aria-label="Toggle privacy shields"
        >
          🛡️
        </button>

        {/* Theme toggle */}
        <button
          className="topbar-btn"
          onClick={onThemeToggle}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
