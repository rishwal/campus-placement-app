// src/pages/StudentDashboard.js
import React, { useState, useEffect } from 'react';
import { jobsAPI, applicationsAPI } from '../services/api';
import JobCard from '../components/Jobs/JobCard';
import ApplicationStatus from '../components/Applications/ApplicationStatus';
import './StudentDashboard.css';

function StudentDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [jobsData, appsData] = await Promise.all([
        jobsAPI.getAll(),
        applicationsAPI.getByStudent(1) // Replace with actual student ID
      ]);
      setJobs(jobsData);
      setApplications(appsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (jobId) => {
    try {
      // In real app, get resume from student profile
      const result = await applicationsAPI.apply(jobId, 'resume.pdf');
      setApplications(prev => [...prev, result]);
      alert('Application submitted successfully!');
    } catch (error) {
      alert('Error applying for job');
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="student-dashboard">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
        <p>Welcome back! Here are your opportunities.</p>
      </div>

      <div className="dashboard-content">
        <div className="applications-section">
          <h2>Your Applications</h2>
          {applications.length > 0 ? (
            <div className="applications-list">
              {applications.map(app => (
                <ApplicationStatus key={app.id} application={app} />
              ))}
            </div>
          ) : (
            <p>No applications yet. Start applying to jobs!</p>
          )}
        </div>

        <div className="jobs-section">
          <h2>Available Jobs</h2>
          <div className="jobs-grid">
            {jobs.map(job => (
              <JobCard key={job.id} job={job} onApply={handleApply} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;