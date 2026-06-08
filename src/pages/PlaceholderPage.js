import React from 'react';
import { Construction } from 'lucide-react';
import './PlaceholderPage.css';

const PlaceholderPage = ({ title, icon: Icon }) => (
  <div className="placeholder-page fade-in">
    <div className="placeholder-content">
      <div className="placeholder-icon">
        {Icon ? <Icon size={40} /> : <Construction size={40} />}
      </div>
      <h2 className="placeholder-title">{title}</h2>
      <p className="placeholder-desc">This section is under construction. Check back soon!</p>
    </div>
  </div>
);

export default PlaceholderPage;
