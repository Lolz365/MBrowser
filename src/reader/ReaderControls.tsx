import React from 'react';
import './ReaderControls.css';

interface ReaderControlsProps {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  readingMode: 'vertical' | 'paged';
}

export function ReaderControls({ currentPage, totalPages, onPrev, onNext, readingMode }: ReaderControlsProps) {
  const hasPages = totalPages > 0;

  return (
    <div className="reader-controls">
      <button
        className="reader-ctrl-btn"
        onClick={onPrev}
        disabled={currentPage <= 1}
        aria-label="Previous page"
      >
        ‹ Prev
      </button>

      <div className="reader-page-counter">
        {hasPages ? (
          <>
            <span className="reader-page-current">{currentPage}</span>
            <span className="reader-page-sep"> / </span>
            <span className="reader-page-total">{totalPages}</span>
          </>
        ) : (
          <span className="reader-page-empty">—<