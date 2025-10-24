// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

function Home() {
  const { user } = useAuth();

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to CampusPlace</h1>
          <p>Your gateway to dream careers and top talent</p>
          <div className="hero-buttons">
            {!user ? (
              <>
                <Link to="/register" className="btn btn-primary">Get Started</Link>
                <Link to="/jobs" className="btn btn-secondary">Browse Jobs</Link>
              </>
            ) : (
              <Link to={user.role === 'student' ? '/student/dashboard' : '/company/dashboard'} 
                    className="btn btn-primary">
                Go to Dashboard
              </Link>
            )}
          </div>
        </div>
        <div className="hero-image">
          <div className="placeholder-image">🎯</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Why Choose CampusPlace?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎓</div>
              <h3>For Students</h3>
              <ul>
                <li>Find your dream job</li>
                <li>Upload and manage resumes</li>
                <li>Track applications</li>
                <li>Get placement alerts</li>
              </ul>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🏢</div>
              <h3>For Companies</h3>
              <ul>
                <li>Post job opportunities</li>
                <li>Access talented students</li>
                <li>Manage applications</li>
                <li>Schedule interviews</li>
              </ul>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast & Efficient</h3>
              <ul>
                <li>Quick application process</li>
                <li>Real-time notifications</li>
                <li>Smart matching</li>
                <li>24/7 support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat">
              <h3>500+</h3>
              <p>Companies Registered</p>
            </div>
            <div className="stat">
              <h3>10,000+</h3>
              <p>Students Placed</p>
            </div>
            <div className="stat">
              <h3>2,000+</h3>
              <p>Job Opportunities</p>
            </div>
            <div className="stat">
              <h3>95%</h3>
              <p>Success Rate</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;