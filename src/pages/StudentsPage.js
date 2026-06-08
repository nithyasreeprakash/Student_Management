import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Plus, Search, Download, RefreshCw, Edit2, Trash2, Filter } from 'lucide-react';
import useStudents from '../hooks/useStudents';
import usePagination from '../hooks/usePagination';
import StudentModal from '../components/StudentModal';
import DeleteDialog from '../components/DeleteDialog';
import Pagination from '../components/Pagination';
import { TableSkeleton } from '../components/LoadingSkeleton';
import { exportToCSV, getInitials, getAvatarColor, getStatusColor } from '../utils/helpers';
import { COURSES } from '../utils/api';
import './StudentsPage.css';

const StudentsPage = () => {
  const { students, loading, error, actionLoading, fetchStudents, addStudent, updateStudent, deleteStudent } = useStudents();
  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    return students.filter(s => {
      const matchesSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase());
      const matchesCourse = !courseFilter || s.course === courseFilter;
      const matchesStatus = !statusFilter || s.status === statusFilter;
      return matchesSearch && matchesCourse && matchesStatus;
    });
  }, [students, search, courseFilter, statusFilter]);

  const { currentPage, totalPages, paginatedData, goToPage, nextPage, prevPage, hasNext, hasPrev, reset } = usePagination(filtered, 7);

  useEffect(() => { reset(); }, [search, courseFilter, statusFilter]);

  const openAdd = () => { setEditStudent(null); setModalOpen(true); };
  const openEdit = (student) => { setEditStudent(student); setModalOpen(true); };
  const handleSubmit = async (data) => {
    if (editStudent) return await updateStudent(editStudent.id, data);
    return await addStudent(data);
  };
  const handleDelete = async () => {
    if (!deleteTarget) return;
    const ok = await deleteStudent(deleteTarget.id);
    if (ok) setDeleteTarget(null);
  };

  return (
    <div className="students-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Students</h1>
          <p className="page-subtitle">{filtered.length} of {students.length} students</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-ghost" onClick={() => exportToCSV(filtered)} title="Export to CSV">
            <Download size={15} /> Export
          </button>
          <button className="btn btn-ghost" onClick={fetchStudents} title="Refresh">
            <RefreshCw size={15} className={loading ? 'spin' : ''} />
          </button>
          <button className="btn btn-primary" onClick={openAdd}>
            <Plus size={15} /> Add Student
          </button>
        </div>
      </div>

      <div className="table-toolbar">
        <div className="search-box">
          <Search size={15} className="search-icon" />
          <input
            className="search-input"
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}>×</button>
          )}
        </div>
        <div className="filters">
          <Filter size={14} className="filter-icon" />
          <select className="filter-select" value={courseFilter} onChange={e => setCourseFilter(e.target.value)}>
            <option value="">All Courses</option>
            {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="">All Status</option>
            {['Active', 'On Leave', 'Graduated', 'Suspended'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {error && (
        <div className="error-banner">
          <span>⚠️ {error}</span>
          <button className="btn btn-ghost" onClick={fetchStudents}>Retry</button>
        </div>
      )}

      <div className="table-container">
        {loading ? (
          <TableSkeleton rows={7} />
        ) : paginatedData.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <h3>No students found</h3>
            <p>{search || courseFilter || statusFilter ? 'Try adjusting your search or filters.' : 'Add your first student to get started.'}</p>
            {!search && !courseFilter && !statusFilter && (
              <button className="btn btn-primary" onClick={openAdd}>
                <Plus size={14} /> Add Student
              </button>
            )}
          </div>
        ) : (
          <table className="students-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Age</th>
                <th>GPA</th>
                <th>Status</th>
                <th>Enrolled</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((student, i) => (
                <tr key={student.id} style={{ animationDelay: `${i * 0.03}s` }} className="table-row">
                  <td>
                    <div className="student-cell">
                      <div className="student-avatar" style={{ background: getAvatarColor(student.name) }}>
                        {getInitials(student.name)}
                      </div>
                      <div className="student-details">
                        <div className="student-name">{student.name}</div>
                        <div className="student-email">{student.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="course-tag">{student.course}</span></td>
                  <td className="text-secondary">{student.age}</td>
                  <td>
                    <span className={`gpa-badge ${parseFloat(student.gpa) >= 3.5 ? 'high' : parseFloat(student.gpa) >= 2.5 ? 'mid' : 'low'}`}>
                      {parseFloat(student.gpa).toFixed(2)}
                    </span>
                  </td>
                  <td>
                    <span className="status-badge" style={{ '--status-color': getStatusColor(student.status) }}>
                      {student.status}
                    </span>
                  </td>
                  <td className="text-secondary text-sm">{student.enrollmentDate || '—'}</td>
                  <td>
                    <div className="action-btns">
                      <button className="action-btn edit" onClick={() => openEdit(student)} title="Edit">
                        <Edit2 size={14} />
                      </button>
                      <button className="action-btn delete" onClick={() => setDeleteTarget(student)} title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPage={goToPage}
        hasNext={hasNext}
        hasPrev={hasPrev}
      />

      <StudentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        student={editStudent}
        loading={actionLoading}
      />

      <DeleteDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        student={deleteTarget}
        loading={actionLoading}
      />
    </div>
  );
};

export default StudentsPage;
