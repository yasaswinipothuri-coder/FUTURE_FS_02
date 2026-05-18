import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LeadList from './LeadList';
import LeadForm from './LeadForm';
import LeadDetail from './LeadDetail';
import './Dashboard.css';

function Dashboard({ onLogout, token }) {
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/leads', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLeads(response.data);
    } catch (error) {
      console.error('Error fetching leads:', error);
    }
  };

  const handleAddLead = async (leadData) => {
    try {
      await axios.post('http://localhost:5000/api/leads', leadData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setShowForm(false);
      fetchLeads();
    } catch (error) {
      console.error('Error adding lead:', error);
    }
  };

  const handleUpdateLead = async (id, data) => {
    try {
      await axios.put(`http://localhost:5000/api/leads/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchLeads();
      if (selectedLead && selectedLead._id === id) {
        setSelectedLead({ ...selectedLead, ...data });
      }
    } catch (error) {
      console.error('Error updating lead:', error);
    }
  };

  const handleDeleteLead = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/leads/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchLeads();
      if (selectedLead && selectedLead._id === id) {
        setSelectedLead(null);
      }
    } catch (error) {
      console.error('Error deleting lead:', error);
    }
  };

  const handleAddNote = async (leadId, content) => {
    try {
      await axios.post(`http://localhost:5000/api/leads/${leadId}/notes`,
        { content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchLeads();
      if (selectedLead && selectedLead._id === leadId) {
        const updatedLead = await axios.get(`http://localhost:5000/api/leads/${leadId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSelectedLead(updatedLead.data);
      }
    } catch (error) {
      console.error('Error adding note:', error);
    }
  };

  const filteredLeads = leads.filter(lead => 
    filter === 'all' ? true : lead.status === filter
  );

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>📊 Lead Management CRM</h1>
        <button onClick={onLogout} className="logout-button">Logout</button>
      </header>

      <div className="dashboard-content">
        <div className="main-panel">
          <div className="panel-header">
            <h2>Leads</h2>
            <button 
              onClick={() => setShowForm(true)} 
              className="add-lead-button"
            >
              + Add Lead
            </button>
          </div>

          <div className="filter-bar">
            <button 
              className={filter === 'all' ? 'active' : ''} 
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={filter === 'new' ? 'active' : ''} 
              onClick={() => setFilter('new')}
            >
              New
            </button>
            <button 
              className={filter === 'contacted' ? 'active' : ''} 
              onClick={() => setFilter('contacted')}
            >
              Contacted
            </button>
            <button 
              className={filter === 'converted' ? 'active' : ''} 
              onClick={() => setFilter('converted')}
            >
              Converted
            </button>
            <button 
              className={filter === 'lost' ? 'active' : ''} 
              onClick={() => setFilter('lost')}
            >
              Lost
            </button>
          </div>

          <LeadList 
            leads={filteredLeads} 
            onSelectLead={setSelectedLead}
            selectedLead={selectedLead}
          />
        </div>

        <div className="detail-panel">
          {selectedLead ? (
            <LeadDetail 
              lead={selectedLead}
              onUpdate={handleUpdateLead}
              onDelete={handleDeleteLead}
              onAddNote={handleAddNote}
              token={token}
            />
          ) : (
            <div className="no-selection">
              <p>Select a lead to view details</p>
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <LeadForm 
          onSubmit={handleAddLead}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default Dashboard;
