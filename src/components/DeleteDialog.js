import React from 'react';
import { AlertTriangle, Loader } from 'lucide-react';
import './DeleteDialog.css';

const DeleteDialog = ({ isOpen, onClose, onConfirm, student, loading }) => {
  if (!isOpen) return null;

  return (
    <div className="dialog-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog">
        <div className="dialog-icon">
          <AlertTriangle size={28} />
        </div>
        <h3 className="dialog-title">Delete Student</h3>
        <p className="dialog-message">
          Are you sure you want to delete <strong>{student?.name}</strong>? 
          This action cannot be undone.
        </p>
        <div className="dialog-actions">
          <button className="btn btn-secondary" onClick={onClose} disabled={loading}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? <><Loader size={14} className="spin" /> Deleting...</> : 'Yes, Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteDialog;
