// src/components/Admin/AdminUsers.js
import React, { useState, useEffect } from 'react';
import './AdminUsers.css';

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    // Mock data - replace with actual API call
    const mockUsers = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@student.edu',
        role: 'student',
        status: 'active',
        registeredDate: '2024-01-15',
        course: 'B.Tech Computer Science'
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@student.edu',
        role: 'student',
        status: 'active',
        registeredDate: '2024-01-16',
        course: 'B.Tech Electrical'
      },
      {
        id: 3,
        name: 'Tech Corp',
        email: 'hr@techcorp.com',
        role: 'company',
        status: 'active',
        registeredDate: '2024-01-10',
        company: 'Tech Corp'
      },
      {
        id: 4,
        name: 'Mike Johnson',
        email: 'mike@student.edu',
        role: 'student',
        status: 'inactive',
        registeredDate: '2024-01-20',
        course: 'MBA'
      }
    ];
    setUsers(mockUsers);
    setLoading(false);
  };

  const filteredUsers = users.filter(user => {
    const matchesFilter = filter === 'all' || user.role === filter;
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleStatusChange = async (userId, newStatus) => {
    // Update user status
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, status: newStatus } : user
    ));
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(prev => prev.filter(user => user.id !== userId));
    }
  };

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  return (
    <div className="admin-users">
      <div className="admin-header">
        <h2>User Management</h2>
        <p>Manage all registered users in the system</p>
      </div>

      <div className="users-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-controls">
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Users</option>
            <option value="student">Students</option>
            <option value="company">Companies</option>
            <option value="admin">Admins</option>
          </select>
        </div>
      </div>

      <div className="users-stats">
        <div className="stat-card">
          <h3>{users.filter(u => u.role === 'student').length}</h3>
          <p>Students</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter(u => u.role === 'company').length}</h3>
          <p>Companies</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter(u => u.status === 'active').length}</h3>
          <p>Active Users</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter(u => u.status === 'inactive').length}</h3>
          <p>Inactive Users</p>
        </div>
      </div>

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Details</th>
              <th>Status</th>
              <th>Registered</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td>
                  <div className="user-info">
                    <div className="user-name">{user.name}</div>
                    <div className="user-email">{user.email}</div>
                  </div>
                </td>
                <td>
                  <span className={`role-badge role-${user.role}`}>
                    {user.role}
                  </span>
                </td>
                <td>
                  <div className="user-details">
                    {user.role === 'student' && (
                      <span>📚 {user.course}</span>
                    )}
                    {user.role === 'company' && (
                      <span>🏢 {user.company}</span>
                    )}
                    {user.role === 'admin' && (
                      <span>⚡ Administrator</span>
                    )}
                  </div>
                </td>
                <td>
                  <select
                    value={user.status}
                    onChange={(e) => handleStatusChange(user.id, e.target.value)}
                    className={`status-select status-${user.status}`}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </td>
                <td>
                  {new Date(user.registeredDate).toLocaleDateString()}
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn btn-sm btn-primary">View</button>
                    <button 
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDeleteUser(user.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredUsers.length === 0 && (
          <div className="no-users">
            <p>No users found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminUsers;