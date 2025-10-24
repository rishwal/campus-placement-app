// src/components/Jobs/CompanyJobCard.js
import React, { useState } from 'react';
import './CompanyJobCard.css';

function CompanyJobCard({ job, onEdit, onDelete, onViewApplications, onManage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'status-active';
      case 'pending': return 'status-pending';
      case 'expired': return 'status-expired';
      case 'draft': return 'status-draft';
      default: return 'status-draft';
    }
  };

  const getApplicationsTrend = () => {
    // Mock trend calculation - replace with actual data
    const trends = ['up', 'down', 'neutral'];
    const trend = trends[Math.floor(Math.random() * trends.length)];
    return {
      trend,
      percentage: trend === 'up' ? '+12%' : trend === 'down' ? '-5%' : '0%'
    };
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isUrgent = () => {
    const deadline = new Date(job.deadline);
    const today = new Date();
    const daysUntilDeadline = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
    return daysUntilDeadline <= 3;
  };

  const isLowApplications = () => {
    return job.applications < 5;
  };

  const trend = getApplicationsTrend();

  return (
    <div className={`company-job-card ${isUrgent() ? 'urgent' : ''} ${isLowApplications() ? 'low-applications' : ''}`}>
      {/* Urgent Badge */}
      {isUrgent() && (
        <div className="urgent-badge-company">Urgent</div>
      )}

      {/* Featured Badge */}
      {job.featured && (
        <div className="featured-badge-company">Featured</div>
      )}

      <div className="job-card-header">
        <h3 className="job-title-company">{job.title}</h3>
        <span className={`job-status ${getStatusColor(job.status)}`}>
          {job.status}
        </span>
      </div>

      <div className="job-details-company">
        <div className="job-meta">
          <div className="meta-item">
            <span className="icon">📍</span>
            <span>{job.location}</span>
          </div>
          <div className="meta-item">
            <span className="icon">💼</span>
            <span>{job.type}</span>
          </div>
          <div className="meta-item">
            <span className="icon">💰</span>
            <span>{job.salary}</span>
          </div>
          <div className="meta-item">
            <span className="icon">📅</span>
            <span>Deadline: {formatDate(job.deadline)}</span>
          </div>
        </div>

        <div className="job-applications">
          <div className="applications-header">
            <div className="applications-count">
              {job.applications} Applications
            </div>
            <div className={`applications-trend trend-${trend.trend}`}>
              {trend.percentage}
            </div>
          </div>
          
          <div className="applications-stats">
            <div className="stat-item stat-pending">
              <div className="stat-value">{Math.floor(job.applications * 0.6)}</div>
              <div className="stat-label">Pending</div>
            </div>
            <div className="stat-item stat-reviewed">
              <div className="stat-value">{Math.floor(job.applications * 0.3)}</div>
              <div className="stat-label">Reviewed</div>
            </div>
            <div className="stat-item stat-shortlisted">
              <div className="stat-value">{Math.floor(job.applications * 0.1)}</div>
              <div className="stat-label">Shortlisted</div>
            </div>
          </div>
        </div>
      </div>

      <div className="job-actions">
        <button 
          className="job-action-btn btn-view"
          onClick={() => onViewApplications(job.id)}
          title="View Applications"
        >
          <span className="icon">👁️</span>
          View
        </button>
        
        <button 
          className="job-action-btn btn-edit"
          onClick={() => onEdit(job.id)}
          title="Edit Job"
        >
          <span className="icon">✏️</span>
          Edit
        </button>
        
        <button 
          className="job-action-btn btn-manage"
          onClick={() => onManage(job.id)}
          title="Manage Job"
        >
          <span className="icon">⚙️</span>
          Manage
        </button>
        
        <button 
          className="job-action-btn btn-delete"
          onClick={() => onDelete(job.id)}
          title="Delete Job"
        >
          <span className="icon">🗑️</span>
          Delete
        </button>
      </div>

      {/* Context Menu (optional for mobile) */}
      {isMenuOpen && (
        <div className="context-menu">
          <button onClick={() => onViewApplications(job.id)}>View Applications</button>
          <button onClick={() => onEdit(job.id)}>Edit Job</button>
          <button onClick={() => onManage(job.id)}>Manage</button>
          <button onClick={() => onDelete(job.id)}>Delete</button>
        </div>
      )}
    </div>
  );
}

export default CompanyJobCard;