import React from 'react';
import './LeadList.css';

function LeadList({ leads, onSelectLead, selectedLead }) {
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
    <div className="lead-list">
      {leads.length === 0 ? (
        <div className="empty-state">
          <p>No leads found</p>
        </div>
      ) : (
        leads.map(lead => (
          <div 
            key={lead._id}
            className={`lead-item ${selectedLead?._id === lead._id ? 'selected' : ''}`}
            onClick={() => onSelectLead(lead)}
          >
            <div className="lead-header">
              <h3>{lead.name}</h3>
              <span 
                className="status-badge"
                style={{ backgroundColor: getStatusColor(lead.status) }}
              >
                {lead.status}
              </span>
            </div>
            <p className="lead-email">{lead.email}</p>
            {lead.phone && <p className="lead-phone">{lead.phone}</p>}
            <div className="lead-meta">
              <span className="source">Source: {lead.source}</span>
              <span className="date">
                {new Date(lead.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default LeadList;
