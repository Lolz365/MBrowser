import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { BrowserView } from './BrowserView';
import { ReaderPane } from '../reader/ReaderPane';
import { useAppStore } from '../state/appStore';
import './Shell.css';

export function Shell() {
  const { readerOpen, theme, setTheme } = useAppStore();

  return (
    <div className="shell" data-theme={theme}>
      <Sidebar />
      <div className="shell-main">
        <TopBar onThemeToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
        <div className="shell-content">
          <BrowserView />
          {readerOpen && <ReaderPane />}
        </div>
      </div>
    </div>
  );
}
