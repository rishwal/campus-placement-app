// src/pages/Applications.js
import React, { useState, useEffect } from 'react';
import { applicationsAPI } from '../services/api';
import ApplicationStatus from '../components/Applications/ApplicationStatus';
import './Applications.css';

function Applications() {
  const [applications, setApplications] = useState([]);
  const [filteredApplications, setFilteredApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadApplications();
  }, []);

  useEffect(() => {
    filterApplications();
  }, [applications, activeFilter, searchTerm]);

  const loadApplications = async () => {
    try {
      // Mock data - replace with actual API call
      const mockApplications = [
        {
          id: 1,
          jobId: 1,
          jobTitle: 'Software Engineer',
          company: 'Tech Corp',
          status: 'pending',
          appliedDate: '2024-01-20',
          location: 'Bangalore',
          salary: '₹12-15 LPA',
          interviewDate: null,
          notes: 'Application under review'
        },
        {
          id: 2,
          jobId: 2,
          jobTitle: 'Frontend Developer',
          company: 'Web Solutions',
          status: 'shortlisted',
          appliedDate: '2024-01-18',
          location: 'Remote',
          salary: '₹10-13 LPA',
          interviewDate: '2024-02-15T10:00:00',
          notes: 'Technical interview scheduled'
        },
        {
          id: 3,
          jobId: 3,
          jobTitle: 'Data Analyst Intern',
          company: 'Data Insights',
          status: 'rejected',
          appliedDate: '2024-01-15',
          location: 'Mumbai',
          salary: '₹25k-30k/month',
          interviewDate: null,
          notes: 'Position filled internally'
        },
        {
          id: 4,
          jobId: 4,
          jobTitle: 'Product Manager',
          company: 'StartUp XYZ',
          status: 'accepted',
          appliedDate: '2024-01-10',
          location: 'Delhi',
          salary: '₹18-22 LPA',
          interviewDate: '2024-01-25T14:30:00',
          notes: 'Offer letter sent'
        },
        {
          id: 5,
          jobId: 5,
          jobTitle: 'Backend Developer',
          company: 'Cloud Systems',
          status: 'reviewed',
          appliedDate: '2024-01-22',
          location: 'Hyderabad',
          salary: '₹14-17 LPA',
          interviewDate: null,
          notes: 'Awaiting interview schedule'
        }
      ];
      setApplications(mockApplications);
    } catch (error) {
      console.error('Error loading applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterApplications = () => {
    let filtered = applications;

    // Filter by status
    if (activeFilter !== 'all') {
      filtered = filtered.filter(app => app.status === activeFilter);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(app =>
        app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredApplications(filtered);
  };

  const getStatusCount = (status) => {
    return applications.filter(app => app.status === status).length;
  };

  const getTotalApplications = () => {
    return applications.length;
  };

  const handleWithdrawApplication = async (applicationId) => {
    if (window.confirm('Are you sure you want to withdraw this application?')) {
      try {
        setApplications(prev => prev.filter(app => app.id !== applicationId));
        // await applicationsAPI.withdraw(applicationId);
      } catch (error) {
        console.error('Error withdrawing application:', error);
        alert('Failed to withdraw application');
      }
    }
  };

  const handleUpdateApplication = async (applicationId, updates) => {
    try {
      setApplications(prev => prev.map(app =>
        app.id === applicationId ? { ...app, ...updates } : app
      ));
      // await applicationsAPI.update(applicationId, updates);
    } catch (error) {
      console.error('Error updating application:', error);
    }
  };

  const downloadApplications = () => {
    // Create CSV content
    const headers = ['Job Title', 'Company', 'Status', 'Applied Date', 'Location', 'Salary'];
    const csvContent = [
      headers.join(','),
      ...filteredApplications.map(app => [
        `"${app.jobTitle}"`,
        `"${app.company}"`,
        `"${app.status}"`,
        `"${app.appliedDate}"`,
        `"${app.location}"`,
        `"${app.salary}"`
      ].join(','))
    ].join('\n');

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-applications.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="applications-loading">
        <div className="loading-spinner"></div>
        <p>Loading your applications...</p>
      </div>
    );
  }

  return (
    <div className="applications-page">
      <div className="applications-header">
        <div className="header-content">
          <h1>My Applications</h1>
          <p>Track and manage your job applications</p>
        </div>
        <button 
          className="btn btn-primary download-btn"
          onClick={downloadApplications}
          disabled={filteredApplications.length === 0}
        >
          📥 Export to CSV
        </button>
      </div>

      {/* Applications Statistics */}
      <div className="applications-stats">
        <div className="application-stat stat-total">
          <h3>{getTotalApplications()}</h3>
          <p>Total Applications</p>
        </div>
        <div className="application-stat stat-pending">
          <h3>{getStatusCount('pending')}</h3>
          <p>Pending</p>
        </div>
        <div className="application-stat stat-reviewed">
          <h3>{getStatusCount('reviewed')}</h3>
          <p>Reviewed</p>
        </div>
        <div className="application-stat stat-shortlisted">
          <h3>{getStatusCount('shortlisted')}</h3>
          <p>Shortlisted</p>
        </div>
        <div className="application-stat stat-rejected">
          <h3>{getStatusCount('rejected')}</h3>
          <p>Rejected</p>
        </div>
        <div className="application-stat stat-accepted">
          <h3>{getStatusCount('accepted')}</h3>
          <p>Accepted</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="applications-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by job title, company, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>

        <div className="application-filter">
          <button
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All
          </button>
          <button
            className={`filter-btn ${activeFilter === 'pending' ? 'active' : ''}`}
            onClick={() => setActiveFilter('pending')}
          >
            Pending
          </button>
          <button
            className={`filter-btn ${activeFilter === 'reviewed' ? 'active' : ''}`}
            onClick={() => setActiveFilter('reviewed')}
          >
            Reviewed
          </button>
          <button
            className={`filter-btn ${activeFilter === 'shortlisted' ? 'active' : ''}`}
            onClick={() => setActiveFilter('shortlisted')}
          >
            Shortlisted
          </button>
          <button
            className={`filter-btn ${activeFilter === 'rejected' ? 'active' : ''}`}
            onClick={() => setActiveFilter('rejected')}
          >
            Rejected
          </button>
          <button
            className={`filter-btn ${activeFilter === 'accepted' ? 'active' : ''}`}
            onClick={() => setActiveFilter('accepted')}
          >
            Accepted
          </button>
        </div>
      </div>

      {/* Applications List */}
      <div className="applications-content">
        <div className="applications-info">
          <p>
            Showing {filteredApplications.length} of {applications.length} applications
            {activeFilter !== 'all' && ` (${activeFilter})`}
          </p>
        </div>

        {filteredApplications.length > 0 ? (
          <div className="applications-list">
            {filteredApplications.map(application => (
              <div key={application.id} className="application-item-wrapper">
                <ApplicationStatus 
                  application={application} 
                  onWithdraw={handleWithdrawApplication}
                  onUpdate={handleUpdateApplication}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="no-applications">
            <div className="no-applications-icon">📭</div>
            <h3>No applications found</h3>
            <p>
              {activeFilter !== 'all' 
                ? `You don't have any ${activeFilter} applications.`
                : searchTerm 
                ? 'No applications match your search criteria.'
                : "You haven't applied to any jobs yet."
              }
            </p>
            {applications.length === 0 && (
              <button 
                className="btn btn-primary"
                onClick={() => window.location.href = '/jobs'}
              >
                Browse Jobs
              </button>
            )}
          </div>
        )}
      </div>

      {/* Application Tips */}
      {applications.length > 0 && (
        <div className="application-tips">
          <h3>💡 Application Tips</h3>
          <div className="tips-grid">
            <div className="tip-card">
              <h4>Follow Up</h4>
              <p>Consider following up on pending applications after 1-2 weeks.</p>
            </div>
            <div className="tip-card">
              <h4>Prepare for Interviews</h4>
              <p>Research the company and practice common interview questions.</p>
            </div>
            <div className="tip-card">
              <h4>Update Your Profile</h4>
              <p>Keep your resume and profile updated with recent achievements.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Applications;