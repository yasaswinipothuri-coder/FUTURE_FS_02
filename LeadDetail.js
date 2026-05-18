import React, { useState } from 'react';
import axios from 'axios';
import './LeadDetail.css';

function LeadDetail({ lead, onUpdate, onDelete, onAddNote, token }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedLead, setEditedLead] = useState(lead);
  const [newNote, setNewNote] = useState('');

  const handleSave = async () => {
    await onUpdate(lead._id, editedLead);
    setIsEditing(false);
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/leads/${lead._id}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onUpdate(lead._id, { status: newStatus });
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (newNote.trim()) {
      await onAddNote(lead._id, newNote);
      setNewNote('');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      await onDelete(lead._id);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return '#28a745';
      case 'contacted': return '#ffc107';
      case 'converted': return '#007bff';
      case 'lost': return '#dc3545';
      default: return '#6c757d';
    }
  };

  return (
    <div className="lead-detail">
      <div className="detail-header">
        <h2>Lead Details</h2>
        <div className="header-actions">
          <button onClick={() => setIsEditing(!isEditing)} className="edit-button">
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
          <button onClick={handleDelete} className="delete-button">Delete</button>
        </div>
      </div>

      {isEditing ? (
        <div className="edit-form">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              value={editedLead.name}
              onChange={(e) => setEditedLead({ ...editedLead, name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={editedLead.email}
              onChange={(e) => setEditedLead({ ...editedLead, email: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              value={editedLead.phone || ''}
              onChange={(e) => setEditedLead({ ...editedLead, phone: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Source</label>
            <select
              value={editedLead.source}
              onChange={(e) => setEditedLead({ ...editedLead, source: e.target.value })}
            >
              <option value="website">Website</option>
              <option value="referral">Referral</option>
              <option value="social_media">Social Media</option>
              <option value="email">Email</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Follow-up Date</label>
            <input
              type="date"
              value={editedLead.followUpDate ? editedLead.followUpDate.split('T')[0] : ''}
              onChange={(e) => setEditedLead({ ...editedLead, followUpDate: e.target.value })}
            />
          </div>
          <button onClick={handleSave} className="save-button">Save</button>
        </div>
      ) : (
        <div className="detail-content">
          <div className="detail-section">
            <h3>Contact Information</h3>
            <p><strong>Name:</strong> {lead.name}</p>
            <p><strong>Email:</strong> {lead.email}</p>
            {lead.phone && <p><strong>Phone:</strong> {lead.phone}</p>}
            <p><strong>Source:</strong> {lead.source}</p>
          </div>

          <div className="detail-section">
            <h3>Status</h3>
            <div className="status-options">
              {['new', 'contacted', 'converted', 'lost'].map(status => (
                <button
                  key={status}
                  className={`status-option ${lead.status === status ? 'active' : ''}`}
                  onClick={() => handleStatusChange(status)}
                  style={lead.status === status ? { backgroundColor: getStatusColor(status) } : {}}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {lead.followUpDate && (
            <div className="detail-section">
              <h3>Follow-up Date</h3>
              <p>{new Date(lead.followUpDate).toLocaleDateString()}</p>
            </div>
          )}

          <div className="detail-section">
            <h3>Notes</h3>
            {lead.notes && lead.notes.length > 0 ? (
              <div className="notes-list">
                {lead.notes.map((note, index) => (
                  <div key={index} className="note-item">
                    <p>{note.content}</p>
                    <span className="note-date">
                      {new Date(note.createdAt).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-notes">No notes yet</p>
            )}
            
            <form onSubmit={handleAddNote} className="add-note-form">
              <textarea
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Add a note..."
                rows="3"
              />
              <button type="submit" className="add-note-button">Add Note</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default LeadDetail;
