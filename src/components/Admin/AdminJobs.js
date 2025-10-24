// src/components/Admin/AdminJobs.js
import React, { useState, useEffect } from 'react';
import './AdminJobs.css';

function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    // Mock data - replace with actual API call
    const mockJobs = [
      {
        id: 1,
        title: 'Software Engineer',
        company: 'Tech Corp',
        status: 'active',
        applications: 45,
        postedDate: '2024-01-15',
        deadline: '2024-02-15',
        type: 'Full-time',
        location: 'Bangalore'
      },
      {
        id: 2,
        title: 'Data Analyst Intern',
        company: 'Data Insights',
        status: 'active',
        applications: 23,
        postedDate: '2024-01-18',
        deadline: '2024-02-18',
        type: 'Internship',
        location: 'Remote'
      },
      {
        id: 3,
        title: 'Product Manager',
        company: 'StartUp XYZ',
        status: 'expired',
        applications: 34,
        postedDate: '2024-01-10',
        deadline: '2024-01-31',
        type: 'Full-time',
        location: 'Mumbai'
      },
      {
        id: 4,
        title: 'Frontend Developer',
        company: 'Web Solutions',
        status: 'pending',
        applications: 0,
        postedDate: '2024-01-20',
        deadline: '2024-03-01',
        type: 'Full-time',
        location: 'Delhi'
      }
    ];
    setJobs(mockJobs);
    setLoading(false);
  };

  const filteredJobs = jobs.filter(job => {
    if (filter === 'all') return true;
    return job.status === filter;
  });

  const handleStatusChange = async (jobId, newStatus) => {
    setJobs(prev => prev.map(job => 
      job.id === jobId ? { ...job, status: newStatus } : job
    ));
  };

  const handleDeleteJob = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      setJobs(prev => prev.filter(job => job.id !== jobId));
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#28a745';
      case 'pending': return '#ffc107';
      case 'expired': return '#6c757d';
      case 'rejected': return '#dc3545';
      default: return '#6c757d';
    }
  };

  if (loading) {
    return <div className="loading">Loading jobs...</div>;
  }

  return (
    <div className="admin-jobs">
      <div className="admin-header">
        <h2>Job Management</h2>
        <p>Manage and monitor all job postings</p>
      </div>

      <div className="jobs-controls">
        <div className="filter-controls">
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Jobs</option>
            <option value="active">Active</option>
            <option value="pending">Pending Approval</option>
            <option value="expired">Expired</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div className="jobs-stats">
        <div className="stat-card">
          <h3>{jobs.length}</h3>
          <p>Total Jobs</p>
        </div>
        <div className="stat-card">
          <h3>{jobs.filter(j => j.status === 'active').length}</h3>
          <p>Active Jobs</p>
        </div>
        <div className="stat-card">
          <h3>{jobs.filter(j => j.status === 'pending').length}</h3>
          <p>Pending Approval</p>
        </div>
        <div className="stat-card">
          <h3>{jobs.reduce((sum, job) => sum + job.applications, 0)}</h3>
          <p>Total Applications</p>
        </div>
      </div>

      <div className="jobs-table-container">
        <table className="jobs-table">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Company</th>
              <th>Type</th>
              <th>Location</th>
              <th>Applications</th>
              <th>Status</th>
              <th>Deadline</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredJobs.map(job => (
              <tr key={job.id}>
                <td>
                  <div className="job-title">{job.title}</div>
                  <div className="job-posted">
                    Posted: {new Date(job.postedDate).toLocaleDateString()}
                  </div>
                </td>
                <td>
                  <div className="company-name">{job.company}</div>
                </td>
                <td>
                  <span className="job-type">{job.type}</span>
                </td>
                <td>
                  <span className="job-location">{job.location}</span>
                </td>
                <td>
                  <div className="applications-count">
                    {job.applications} applications
                  </div>
                </td>
                <td>
                  <select
                    value={job.status}
                    onChange={(e) => handleStatusChange(job.id, e.target.value)}
                    className={`status-select status-${job.status}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="active">Active</option>
                    <option value="expired">Expired</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
                <td>
                  <div className={`deadline ${new Date(job.deadline) < new Date() ? 'expired' : ''}`}>
                    {new Date(job.deadline).toLocaleDateString()}
                  </div>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn btn-sm btn-primary">View</button>
                    <button className="btn btn-sm btn-secondary">Edit</button>
                    <button 
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDeleteJob(job.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredJobs.length === 0 && (
          <div className="no-jobs">
            <p>No jobs found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminJobs;