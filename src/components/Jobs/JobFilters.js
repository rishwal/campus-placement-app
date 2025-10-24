// src/components/Jobs/JobFilters.js
import React from 'react';
import './JobFilters.css';

function JobFilters({ filters, setFilters }) {
  const handleChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      location: '',
      type: '',
      company: ''
    });
  };

  return (
    <div className="job-filters">
      <div className="filter-group">
        <input
          type="text"
          placeholder="Search jobs, companies..."
          value={filters.search}
          onChange={(e) => handleChange('search', e.target.value)}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <input
          type="text"
          placeholder="Location"
          value={filters.location}
          onChange={(e) => handleChange('location', e.target.value)}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <select
          value={filters.type}
          onChange={(e) => handleChange('type', e.target.value)}
          className="filter-select"
        >
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
          <option value="Contract">Contract</option>
        </select>
      </div>

      <div className="filter-group">
        <input
          type="text"
          placeholder="Company"
          value={filters.company}
          onChange={(e) => handleChange('company', e.target.value)}
          className="filter-input"
        />
      </div>

      <button onClick={clearFilters} className="btn btn-secondary">
        Clear Filters
      </button>
    </div>
  );
}

export default JobFilters;