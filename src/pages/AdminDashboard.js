// src/pages/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import AdminUsers from '../components/Admin/AdminUsers';
import AdminJobs from '../components/Admin/AdminJobs';
import AdminStats from '../components/Admin/AdminStats';
import './AdminDashboard.css';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalJobs: 0,
    totalApplications: 0,
    pendingApprovals: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    // Mock stats data
    setStats({
      totalUsers: 1250,
      totalJobs: 345,
      totalApplications: 2890,
      pendingApprovals: 23
    });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'stats':
        return <AdminStats stats={stats} />;
      case 'users':
        return <AdminUsers />;
      case 'jobs':
        return <AdminJobs />;
      default:
        return <AdminStats stats={stats} />;
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage the campus placement portal</p>
      </div>

      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          📊 Statistics
        </button>
        <button 
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          👥 Users
        </button>
        <button 
          className={`tab-btn ${activeTab === 'jobs' ? 'active' : ''}`}
          onClick={() => setActiveTab('jobs')}
        >
          💼 Jobs
        </button>
      </div>

      <div className="admin-content">
        {renderTabContent()}
      </div>
    </div>
  );
}

export default AdminDashboard;