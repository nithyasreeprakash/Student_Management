import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import StudentsPage from './pages/StudentsPage';
import PlaceholderPage from './pages/PlaceholderPage';
import useStudents from './hooks/useStudents';
import { BookOpen, BarChart2, Settings } from 'lucide-react';
import './App.css';

const AppContent = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { students, loading } = useStudents();

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard students={students} loading={loading} />;
      case 'students':
        return <StudentsPage />;
      case 'courses':
        return <PlaceholderPage title="Courses" icon={BookOpen} />;
      case 'analytics':
        return <PlaceholderPage title="Analytics" icon={BarChart2} />;
      case 'settings':
        return <PlaceholderPage title="Settings" icon={Settings} />;
      default:
        return <Dashboard students={students} />;
    }
  };

  return (
    <div className="app">
      <Navbar sidebarOpen={sidebarOpen} onToggleSidebar={() => setSidebarOpen(o => !o)} />
      <Sidebar
        isOpen={sidebarOpen}
        currentView={currentView}
        onNavigate={setCurrentView}
        onClose={() => setSidebarOpen(false)}
      />
      <main className="main-content">
        {renderView()}
      </main>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border)',
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            borderRadius: '10px',
          },
          success: { iconTheme: { primary: '#10b981', secondary: 'white' } },
          error: { iconTheme: { primary: '#ef4444', secondary: 'white' } },
        }}
      />
    </div>
  );
};

const App = () => (
  <ThemeProvider>
    <AppContent />
  </ThemeProvider>
);

export default App;
