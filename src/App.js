// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Layout Components
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';

// Page Components
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import CompanyDashboard from './pages/companyDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Jobs from './pages/Jobs';
import Profile from './pages/Profile';
import Applications from './pages/Applications';

// Admin Components
import AdminUsers from './components/Admin/AdminUsers';
import AdminJobs from './components/Admin/AdminJobs';
import AdminStats from './components/Admin/AdminStats';

// CSS Imports
import './App.css';
import './components/Layout/Navbar.css';
import './components/Layout/Footer.css';
import './pages/Home.css';
import './pages/Auth.css';
import './pages/StudentDashboard.css';
import './pages/CompanyDashboard.css';
import './pages/AdminDashboard.css';
import './pages/Jobs.css';
import './pages/Profile.css';
import './pages/Applications.css';
import './components/Jobs/JobCard.css';
import './components/Jobs/JobFilters.css';
import './components/Jobs/JobForm.css';
import './components/Jobs/CompanyJobCard.css';
import './components/Applications/ApplicationStatus.css';
import './components/Admin/AdminUsers.css';
import './components/Admin/AdminJobs.css';
import './components/Admin/AdminStats.css';

function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="access-denied">
        <h2>Access Denied</h2>
        <p>You don't have permission to access this page.</p>
        <Navigate to="/" />
      </div>
    );
  }
  
  return children;
}

function PublicRoute({ children }) {
  const { user } = useAuth();
  
  if (user) {
    // Redirect to appropriate dashboard based on role
    switch (user.role) {
      case 'student':
        return <Navigate to="/student/dashboard" />;
      case 'company':
        return <Navigate to="/company/dashboard" />;
      case 'admin':
        return <Navigate to="/admin/dashboard" />;
      default:
        return <Navigate to="/" />;
    }
  }
  
  return children;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<Jobs />} />
              
              {/* Authentication Routes - Redirect if already logged in */}
              <Route path="/login" element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } />
              <Route path="/register" element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              } />
              
              {/* Student Routes */}
              <Route path="/student/dashboard" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              } />
              <Route path="/student/profile" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="/student/applications" element={
                <ProtectedRoute allowedRoles={['student']}>
                  <Applications />
                </ProtectedRoute>
              } />
              
              {/* Company Routes */}
              <Route path="/company/dashboard" element={
                <ProtectedRoute allowedRoles={['company']}>
                  <CompanyDashboard />
                </ProtectedRoute>
              } />
              <Route path="/company/jobs" element={
                <ProtectedRoute allowedRoles={['company']}>
                  <div>Company Jobs Management - Coming Soon</div>
                </ProtectedRoute>
              } />
              <Route path="/company/applications" element={
                <ProtectedRoute allowedRoles={['company']}>
                  <div>Company Applications - Coming Soon</div>
                </ProtectedRoute>
              } />
              
              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/users" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminUsers />
                </ProtectedRoute>
              } />
              <Route path="/admin/jobs" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminJobs />
                </ProtectedRoute>
              } />
              <Route path="/admin/stats" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminStats />
                </ProtectedRoute>
              } />
              
              {/* Profile Route (accessible by all authenticated users) */}
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              
              {/* 404 Route */}
              <Route path="*" element={
                <div className="not-found">
                  <h2>404 - Page Not Found</h2>
                  <p>The page you're looking for doesn't exist.</p>
                  <a href="/" className="btn btn-primary">Go Home</a>
                </div>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;