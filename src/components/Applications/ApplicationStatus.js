// src/components/Applications/ApplicationStatus.js
import React from 'react';
import './ApplicationStatus.css';

function ApplicationStatus({ application }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ffc107';
      case 'reviewed': return '#17a2b8';
      case 'shortlisted': return '#007bff';
      case 'rejected': return '#dc3545';
      case 'accepted': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className="application-status">
      <div className="application-header">
        <h4>{application.jobTitle}</h4>
        <span 
          className="status-badge"
          style={{ backgroundColor: getStatusColor(application.status) }}
        >
          {getStatusText(application.status)}
        </span>
      </div>
      
      <div className="application-details">
        <p className="company">{application.company}</p>
        <p className="applied-date">
          Applied: {new Date(application.appliedDate).toLocaleDateString()}
        </p>
      </div>

      {application.interviewDate && (
        <div className="interview-info">
          <strong>Interview: </strong>
          {new Date(application.interviewDate).toLocaleString()}
        </div>
      )}
    </div>
  );
}

export default ApplicationStatus;