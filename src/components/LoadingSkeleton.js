import React from 'react';
import './LoadingSkeleton.css';

const Skeleton = ({ width, height, style }) => (
  <div className="skeleton" style={{ width, height, ...style }} />
);

export const TableSkeleton = ({ rows = 6 }) => (
  <div className="skeleton-table">
    {Array.from({ length: rows }).map((_, i) => (
      <div className="skeleton-row" key={i} style={{ animationDelay: `${i * 0.05}s` }}>
        <Skeleton width="36px" height="36px" style={{ borderRadius: '50%' }} />
        <div className="skeleton-cell-group">
          <Skeleton width="140px" height="14px" />
          <Skeleton width="100px" height="12px" />
        </div>
        <Skeleton width="90px" height="12px" />
        <Skeleton width="70px" height="12px" />
        <Skeleton width="60px" height="22px" style={{ borderRadius: '20px' }} />
        <Skeleton width="70px" height="28px" style={{ borderRadius: '8px' }} />
      </div>
    ))}
  </div>
);

export const StatSkeleton = () => (
  <div className="stat-skeleton-grid">
    {[1, 2, 3, 4].map(i => (
      <div className="stat-skeleton" key={i}>
        <Skeleton width="44px" height="44px" style={{ borderRadius: '10px' }} />
        <div>
          <Skeleton width="60px" height="28px" />
          <Skeleton width="80px" height="12px" style={{ marginTop: '6px' }} />
        </div>
      </div>
    ))}
  </div>
);

export default Skeleton;
