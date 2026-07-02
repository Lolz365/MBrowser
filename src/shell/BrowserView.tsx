import React, { useEffect, useRef } from 'react';
import { useAppStore } from '../state/appStore';
import { applyPrivacyRules } from '../privacy/blocker';
import './BrowserView.css';

export function BrowserView() {
  const { currentUrl, readerOpen, privacyEnabled } = useAppStore();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (privacyEnabled && iframeRef.current) {
      // Privacy rules are applied at network/CSP level in production (Tauri)
      // Here we apply cosmetic rules post-load
      try {
        applyPrivacyRules(iframeRef.current);
      } catch {
        // Cross-origin iframes block direct DOM access — expected in web prototype
      }
    }
  }, [currentUrl, privacyEnabled]);

  return (
    <div className={`browser-view ${readerOpen ? 'browser-view--split' : ''}`}>
      {currentUrl ? (
        <iframe
          ref={iframeRef}
          src={currentUrl}
          title="Browser view"
          className="browser-iframe"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      ) : (
        <div className="browser-empty">
          <div className="browser-empty-icon">📖</div>
          <h2 className="browser-empty-title">MBrowser</h2>
          <p className="browser-empty-sub">Privacy-first browser for manga readers</p>
          <p className="browser-empty-hint">Type a URL or manga site above to begin</p>
        </div>
      )}
    </div>
  );
}
