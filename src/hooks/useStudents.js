import { useState, useEffect, useCallback } from 'react';
import { studentAPI } from '../utils/api';
import toast from 'react-hot-toast';

const useStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await studentAPI.getAll();
      setStudents(data);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to load students: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const addStudent = async (studentData) => {
    setActionLoading(true);
    try {
      const newStudent = await studentAPI.create(studentData);
      // JSONPlaceholder always returns id 11, so generate unique local id
      const studentWithId = { ...newStudent, id: Date.now() };
      setStudents(prev => [studentWithId, ...prev]);
      toast.success('Student added successfully!');
      return true;
    } catch (err) {
      toast.error('Failed to add student: ' + err.message);
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  const updateStudent = async (id, studentData) => {
    setActionLoading(true);
    try {
      const updatedStudent = await studentAPI.update(id, studentData);
      setStudents(prev => prev.map(s => s.id === id ? { ...s, ...updatedStudent } : s));
      toast.success('Student updated successfully!');
      return true;
    } catch (err) {
      toast.error('Failed to update student: ' + err.message);
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  const deleteStudent = async (id) => {
    setActionLoading(true);
    try {
      await studentAPI.delete(id);
      setStudents(prev => prev.filter(s => s.id !== id));
      toast.success('Student deleted successfully!');
      return true;
    } catch (err) {
      toast.error('Failed to delete student: ' + err.message);
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  return {
    students,
    loading,
    error,
    actionLoading,
    fetchStudents,
    addStudent,
    updateStudent,
    deleteStudent,
  };
};

export default useStudents;
