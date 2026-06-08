import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Pagination.css';

const Pagination = ({ currentPage, totalPages, onPage, hasNext, hasPrev }) => {
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages = [];
    const delta = 2;
    const start = Math.max(2, currentPage - delta);
    const end = Math.min(totalPages - 1, currentPage + delta);

    pages.push(1);
    if (start > 2) pages.push('...');
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages - 1) pages.push('...');
    if (totalPages > 1) pages.push(totalPages);

    return pages;
  };

  return (
    <div className="pagination">
      <button className="page-btn" onClick={() => onPage(currentPage - 1)} disabled={!hasPrev}>
        <ChevronLeft size={16} />
      </button>

      {getPages().map((page, i) => (
        page === '...'
          ? <span key={`ellipsis-${i}`} className="page-ellipsis">…</span>
          : (
            <button
              key={page}
              className={`page-btn ${page === currentPage ? 'active' : ''}`}
              onClick={() => onPage(page)}
            >
              {page}
            </button>
          )
      ))}

      <button className="page-btn" onClick={() => onPage(currentPage + 1)} disabled={!hasNext}>
        <ChevronRight size={16} />
      </button>
    </div>
  );
};

export default Pagination;
