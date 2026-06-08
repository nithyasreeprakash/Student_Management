// Export students to CSV
export const exportToCSV = (students, filename = 'students.csv') => {
  if (!students.length) return;

  const headers = ['ID', 'Name', 'Email', 'Course', 'Age', 'GPA', 'Status', 'Enrollment Date'];
  const rows = students.map(s => [
    s.id, s.name, s.email, s.course, s.age, s.gpa, s.status, s.enrollmentDate
  ]);

  const csvContent = [headers, ...rows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Debounce function
export const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

// Get status color
export const getStatusColor = (status) => {
  const colors = {
    Active: '#10b981',
    'On Leave': '#f59e0b',
    Graduated: '#6366f1',
    Suspended: '#ef4444',
  };
  return colors[status] || '#94a3b8';
};

// Get initials from name
export const getInitials = (name) => {
  if (!name) return '?';
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
};

// Generate avatar color from name
export const getAvatarColor = (name) => {
  const colors = [
    '#6366f1', '#8b5cf6', '#ec4899', '#ef4444',
    '#f59e0b', '#10b981', '#14b8a6', '#3b82f6',
  ];
  if (!name) return colors[0];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

// Validate student form
export const validateStudent = (data) => {
  const errors = {};
  if (!data.name?.trim()) errors.name = 'Name is required';
  else if (data.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';

  if (!data.email?.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Invalid email address';

  if (!data.course) errors.course = 'Course is required';

  if (!data.age) errors.age = 'Age is required';
  else if (isNaN(data.age) || data.age < 15 || data.age > 60) errors.age = 'Age must be between 15 and 60';

  if (data.gpa && (isNaN(data.gpa) || data.gpa < 0 || data.gpa > 4)) {
    errors.gpa = 'GPA must be between 0 and 4';
  }
  return errors;
};
