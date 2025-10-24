// src/pages/CompanyDashboard.js
import React, { useState, useEffect } from 'react';
import { jobsAPI } from '../services/api';
import JobForm from '../components/Jobs/JobForm';
import CompanyJobCard from '../components/Jobs/CompanyJobCard';
import './CompanyDashboard.css';

function CompanyDashboard() {
  const [jobs, setJobs] = useState([]);
  const [showJobForm, setShowJobForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCompanyJobs();
  }, []);

  const loadCompanyJobs = async () => {
    try {
      // In real app, filter by company ID
      const jobsData = await jobsAPI.getAll();
      setJobs(jobsData.filter(job => job.company === 'Tech Corp')); // Mock filter
    } catch (error) {
      console.error('Error loading jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateJob = async (jobData) => {
    try {
      const newJob = await jobsAPI.create({
        ...jobData,
        company: 'Tech Corp', // Mock company name
        postedDate: new Date().toISOString()
      });
      setJobs(prev => [newJob, ...prev]);
      setShowJobForm(false);
      alert('Job posted successfully!');
    } catch (error) {
      alert('Error creating job');
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="company-dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Company Dashboard</h1>
          <p>Manage your job postings and applications</p>
        </div>
        <button 
          onClick={() => setShowJobForm(true)}
          className="btn btn-primary"
        >
          Post New Job
        </button>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{jobs.length}</h3>
          <p>Active Jobs</p>
        </div>
        <div className="stat-card">
          <h3>45</h3>
          <p>Total Applications</p>
        </div>
        <div className="stat-card">
          <h3>12</h3>
          <p>Interviews Scheduled</p>
        </div>
        <div className="stat-card">
          <h3>8</h3>
          <p>Placements</p>
        </div>
      </div>

      <div className="jobs-section">
        <h2>Your Job Postings</h2>
        {jobs.length > 0 ? (
          <div className="company-jobs-grid">
            {jobs.map(job => (
              <CompanyJobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="no-jobs">
            <h3>No jobs posted yet</h3>
            <p>Start by posting your first job opportunity</p>
            <button 
              onClick={() => setShowJobForm(true)}
              className="btn btn-primary"
            >
              Post Your First Job
            </button>
          </div>
        )}
      </div>

      {showJobForm && (
        <JobForm
          onSubmit={handleCreateJob}
          onCancel={() => setShowJobForm(false)}
        />
      )}
    </div>
  );
}

export default CompanyDashboard;