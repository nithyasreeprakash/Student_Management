import React from 'react';
import { LayoutDashboard, Users, BookOpen, BarChart2, Settings, X } from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', view: 'dashboard' },
  { icon: Users, label: 'Students', view: 'students' },
  { icon: BookOpen, label: 'Courses', view: 'courses' },
  { icon: BarChart2, label: 'Analytics', view: 'analytics' },
  { icon: Settings, label: 'Settings', view: 'settings' },
];

const Sidebar = ({ isOpen, currentView, onNavigate, onClose }) => {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <span className="sidebar-title">Navigation</span>
          <button className="sidebar-close" onClick={onClose}>
            <X size={16} />
          </button>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(({ icon: Icon, label, view }) => (
            <button
              key={view}
              className={`sidebar-item ${currentView === view ? 'active' : ''}`}
              onClick={() => { onNavigate(view); onClose(); }}
            >
              <Icon size={18} />
              <span>{label}</span>
              {currentView === view && <div className="active-indicator" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="sidebar-version">EduTrack v1.0</div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
