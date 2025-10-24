// src/components/Jobs/JobCard.js
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import './JobCard.css';

function JobCard({ job, onApply }) {
  const { user } = useAuth();

  return (
    <div className="job-card">
      <div className="job-header">
        <h3 className="job-title">{job.title}</h3>
        <span className="company-name">{job.company}</span>
      </div>
      
      <div className="job-details">
        <div className="job-info">
          <span className="location">📍 {job.location}</span>
          <span className="type">💼 {job.type}</span>
          <span className="salary">💰 {job.salary}</span>
        </div>
        
        <p className="job-description">
          {job.description.length > 150 
            ? `${job.description.substring(0, 150)}...` 
            : job.description
          }
        </p>
        
        <div className="job-requirements">
          <strong>Requirements:</strong>
          <div className="tags">
            {job.requirements.map((req, index) => (
              <span key={index} className="tag">{req}</span>
            ))}
          </div>
        </div>
        
        <div className="job-footer">
          <div className="job-dates">
            <span>Posted: {new Date(job.postedDate).toLocaleDateString()}</span>
            <span>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
          </div>
          
          {user?.role === 'student' && (
            <button 
              onClick={() => onApply(job.id)}
              className="apply-btn"
            >
              Apply Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default JobCard;