import React, { useState, useEffect } from 'react';
import { X, User, Mail, BookOpen, Calendar, Hash, Loader } from 'lucide-react';
import { COURSES } from '../utils/api';
import { validateStudent } from '../utils/helpers';
import './StudentModal.css';

const STATUSES = ['Active', 'On Leave', 'Graduated', 'Suspended'];

const defaultForm = {
  name: '', email: '', course: '', age: '', gpa: '', status: 'Active', enrollmentDate: ''
};

const StudentModal = ({ isOpen, onClose, onSubmit, student, loading }) => {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  const isEditing = !!student;

  useEffect(() => {
    if (isOpen) {
      setForm(student ? {
        name: student.name || '',
        email: student.email || '',
        course: student.course || '',
        age: student.age || '',
        gpa: student.gpa || '',
        status: student.status || 'Active',
        enrollmentDate: student.enrollmentDate || '',
      } : defaultForm);
      setErrors({});
    }
  }, [isOpen, student]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateStudent(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const success = await onSubmit({ ...form, age: parseInt(form.age), gpa: parseFloat(form.gpa) || 0 });
    if (success) onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{isEditing ? 'Edit Student' : 'Add New Student'}</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">
                <User size={14} /> Full Name
              </label>
              <input
                className={`form-input ${errors.name ? 'error' : ''}`}
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">
                <Mail size={14} /> Email Address
              </label>
              <input
                className={`form-input ${errors.email ? 'error' : ''}`}
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">
                <BookOpen size={14} /> Course
              </label>
              <select
                className={`form-input ${errors.course ? 'error' : ''}`}
                name="course"
                value={form.course}
                onChange={handleChange}
              >
                <option value="">Select a course</option>
                {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.course && <span className="form-error">{errors.course}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">
                <Hash size={14} /> Age
              </label>
              <input
                className={`form-input ${errors.age ? 'error' : ''}`}
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                placeholder="21"
                min="15"
                max="60"
              />
              {errors.age && <span className="form-error">{errors.age}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">GPA (0–4)</label>
              <input
                className={`form-input ${errors.gpa ? 'error' : ''}`}
                type="number"
                name="gpa"
                value={form.gpa}
                onChange={handleChange}
                placeholder="3.50"
                step="0.01"
                min="0"
                max="4"
              />
              {errors.gpa && <span className="form-error">{errors.gpa}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-input" name="status" value={form.status} onChange={handleChange}>
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="form-group span-2">
              <label className="form-label">
                <Calendar size={14} /> Enrollment Date
              </label>
              <input
                className="form-input"
                type="date"
                name="enrollmentDate"
                value={form.enrollmentDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <><Loader size={14} className="spin" /> {isEditing ? 'Updating...' : 'Adding...'}</>
              ) : (
                isEditing ? 'Update Student' : 'Add Student'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentModal;
