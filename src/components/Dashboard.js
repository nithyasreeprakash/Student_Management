import React, { useMemo } from 'react';
import { Users, BookOpen, TrendingUp, Award, GraduationCap } from 'lucide-react';
import { getAvatarColor, getInitials, getStatusColor } from '../utils/helpers';
import './Dashboard.css';

const StatCard = ({ icon: Icon, label, value, color, subtitle }) => (
  <div className="stat-card" style={{ '--accent-color': color }}>
    <div className="stat-icon">
      <Icon size={20} />
    </div>
    <div className="stat-content">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {subtitle && <div className="stat-subtitle">{subtitle}</div>}
    </div>
  </div>
);

const Dashboard = ({ students }) => {
  const stats = useMemo(() => {
    const uniqueCourses = [...new Set(students.map(s => s.course))];
    const active = students.filter(s => s.status === 'Active').length;
    const avgGPA = students.length
      ? (students.reduce((sum, s) => sum + parseFloat(s.gpa || 0), 0) / students.length).toFixed(2)
      : '0.00';
    const graduated = students.filter(s => s.status === 'Graduated').length;

    return { total: students.length, courses: uniqueCourses.length, active, avgGPA, graduated };
  }, [students]);

  const courseBreakdown = useMemo(() => {
    const counts = {};
    students.forEach(s => { counts[s.course] = (counts[s.course] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [students]);

  const recentStudents = students.slice(0, 5);

  return (
    <div className="dashboard fade-in">
      <div className="dashboard-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome back! Here's what's happening.</p>
      </div>

      <div className="stats-grid">
        <StatCard icon={Users} label="Total Students" value={stats.total} color="#6366f1" subtitle="Enrolled" />
        <StatCard icon={BookOpen} label="Courses" value={stats.courses} color="#10b981" subtitle="Available" />
        <StatCard icon={TrendingUp} label="Active Students" value={stats.active} color="#3b82f6" subtitle="Currently studying" />
        <StatCard icon={Award} label="Average GPA" value={stats.avgGPA} color="#f59e0b" subtitle="Across all students" />
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h3 className="card-title">Top Courses</h3>
            <BookOpen size={16} className="card-icon" />
          </div>
          <div className="course-list">
            {courseBreakdown.map(([course, count], i) => {
              const pct = stats.total ? Math.round((count / stats.total) * 100) : 0;
              return (
                <div key={course} className="course-item">
                  <div className="course-rank">#{i + 1}</div>
                  <div className="course-info">
                    <div className="course-name">{course}</div>
                    <div className="course-bar">
                      <div className="course-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <div className="course-count">{count}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h3 className="card-title">Recent Students</h3>
            <GraduationCap size={16} className="card-icon" />
          </div>
          <div className="recent-list">
            {recentStudents.map(student => (
              <div key={student.id} className="recent-item">
                <div
                  className="student-avatar-sm"
                  style={{ background: getAvatarColor(student.name) }}
                >
                  {getInitials(student.name)}
                </div>
                <div className="recent-info">
                  <div className="recent-name">{student.name}</div>
                  <div className="recent-course">{student.course}</div>
                </div>
                <span
                  className="status-badge"
                  style={{ '--status-color': getStatusColor(student.status) }}
                >
                  {student.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
