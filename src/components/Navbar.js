import React from 'react';
import { Sun, Moon, GraduationCap, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = ({ sidebarOpen, onToggleSidebar }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="menu-btn" onClick={onToggleSidebar} aria-label="Toggle sidebar">
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className="navbar-brand">
          <div className="brand-icon">
            <GraduationCap size={20} />
          </div>
          <div className="brand-text">
            <span className="brand-name">EduTrack</span>
            <span className="brand-sub">Student Management</span>
          </div>
        </div>
      </div>

      <div className="navbar-right">
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className="navbar-avatar" title="Admin User">
          A
        </div>
      </div>
    </header>
  );
};

export default Navbar;
