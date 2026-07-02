import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useAppStore } from '../state/appStore';
import { useReaderStore } from '../state/readerStore';
import { ReaderControls } from './ReaderControls';
import { PageImage } from './PageImage';
import './ReaderPane.css';

export function ReaderPane() {
  const { setReaderOpen, currentUrl } = useAppStore();
  const {
    pages, currentPage, setCurrentPage,
    chapterTitle, totalPages, readingMode,
    setReadingMode, isFullscreen, setFullscreen,
  } = useReaderStore();

  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollPage, setScrollPage] = useState(1);

  // Track scroll position to update page counter in vertical mode
  const handleScroll = useCallback(() => {
    if (!containerRef.current || readingMode !== 'vertical') return;
    const el = containerRef.current;
    const scrollRatio = el.scrollTop / (el.scrollHeight - el.clientHeight || 1);
    const page = Math.round(scrollRatio * (totalPages - 1)) + 1;
    setScrollPage(Math.max(1, Math.min(page, totalPages)));
  }, [readingMode, totalPages]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const displayPage = readingMode === 'vertical' ? scrollPage : currentPage;

  return (
    <div className={`reader-pane ${isFullscreen ? 'reader-pane--fullscreen' : ''}`}>
      {/* Header */}
      <div className="reader-header">
        <div className="reader-title">
          <span className="reader-badge">📖</span>
          <span className="reader-chapter">{chapterTitle || 'Manga Reader'}</span>
        </div>
        <div className="reader-header-actions">
          <button
            className="reader-btn"
            onClick={() => setFullscreen(!isFullscreen)}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            aria-label="Toggle fullscreen"
          >
            {isFullscreen ? '⊡' : '⛶'}
          </button>
          <button
            className="reader-btn"
            onClick={() => setReaderOpen(false)}
            title="Close reader"
            aria-label="Close manga reader"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Reading mode toggle */}
      <div className="reader-mode-bar">
        <button
          className={`reader-mode-btn ${readingMode === 'vertical' ? 'active' : ''}`}
          onClick={() => setReadingMode('vertical')}
        >↕ Scroll</button>
        <button
          className={`reader-mode-btn ${readingMode === 'paged' ? 'active' : ''}`}
          onClick={() => setReadingMode('paged')}
        >▷ Paged</button>
      </div>

      {/* Pages */}
      <div
        ref={containerRef}
        className={`reader-content reader-content--${readingMode}`}
      >
        {pages.length === 0 ? (
          <div className="reader-empty">
            <p>Navigate to a manga chapter</p>
            <p className="reader-empty-sub">MBrowser will detect supported pages automatically</p>
          </div>
        ) : readingMode === 'vertical' ? (
          pages.map((src, i) => (
            <PageImage key={i} src={src} index={i} total={totalPages} />
          ))
        ) : (
          <PageImage
            src={pages[currentPage - 1]}
            index={currentPage - 1}
            total={totalPages}
            paged
          />
        )}
      </div>

      {/* Bottom controls */}
      <ReaderControls
        currentPage={displayPage}
        totalPages={totalPages}
        onPrev={() => setCurrentPage(Math.max(1, currentPage - 1))}
        onNext={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
        readingMode={readingMode}
      />
    </div>
  );
}
