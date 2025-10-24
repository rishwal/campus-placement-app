// src/components/Admin/AdminStats.js
import React, { useState, useEffect } from 'react';
import './AdminStats.css';

function AdminStats() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    // Mock data - replace with actual API call
    const mockStats = {
      totalUsers: 1250,
      totalJobs: 345,
      totalApplications: 2890,
      activeJobs: 234,
      pendingApprovals: 23,
      placements: 156,
      companies: 89,
      students: 1161,
      monthlyGrowth: 15.3
    };
    setStats(mockStats);
    setLoading(false);
  };

  if (loading) {
    return <div className="loading">Loading statistics...</div>;
  }

  return (
    <div className="admin-stats">
      <div className="admin-header">
        <h2>System Statistics</h2>
        <p>Overview of platform performance and usage</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>{stats.totalUsers?.toLocaleString()}</h3>
            <p>Total Users</p>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">💼</div>
          <div className="stat-info">
            <h3>{stats.totalJobs?.toLocaleString()}</h3>
            <p>Total Jobs Posted</p>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">📨</div>
          <div className="stat-info">
            <h3>{stats.totalApplications?.toLocaleString()}</h3>
            <p>Total Applications</p>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{stats.placements?.toLocaleString()}</h3>
            <p>Successful Placements</p>
          </div>
        </div>
      </div>

      <div className="detailed-stats">
        <div className="stats-row">
          <div className="detail-stat">
            <h4>User Breakdown</h4>
            <div className="breakdown">
              <div className="breakdown-item">
                <span className="label">Students:</span>
                <span className="value">{stats.students?.toLocaleString()}</span>
              </div>
              <div className="breakdown-item">
                <span className="label">Companies:</span>
                <span className="value">{stats.companies?.toLocaleString()}</span>
              </div>
              <div className="breakdown-item">
                <span className="label">Active Jobs:</span>
                <span className="value">{stats.activeJobs?.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="detail-stat">
            <h4>Platform Growth</h4>
            <div className="growth-indicator">
              <div className="growth-rate positive">
                <span className="arrow">📈</span>
                <span className="percentage">+{stats.monthlyGrowth}%</span>
              </div>
              <p>Monthly user growth</p>
            </div>
          </div>

          <div className="detail-stat">
            <h4>Pending Actions</h4>
            <div className="pending-actions">
              <div className="pending-item">
                <span className="label">Job Approvals:</span>
                <span className="value warning">{stats.pendingApprovals}</span>
              </div>
              <div className="pending-item">
                <span className="label">User Verifications:</span>
                <span className="value warning">12</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">🎓</div>
            <div className="activity-content">
              <p><strong>John Doe</strong> applied for <strong>Software Engineer</strong> at Tech Corp</p>
              <span className="activity-time">2 hours ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">🏢</div>
            <div className="activity-content">
              <p><strong>Data Insights</strong> posted a new job: <strong>Data Analyst Intern</strong></p>
              <span className="activity-time">5 hours ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">✅</div>
            <div className="activity-content">
              <p><strong>Jane Smith</strong> got placed at <strong>Web Solutions</strong></p>
              <span className="activity-time">1 day ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminStats;