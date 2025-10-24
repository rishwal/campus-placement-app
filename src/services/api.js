// src/services/api.js
const API_BASE_URL = 'http://localhost:5000/api';

// Mock API functions - Replace with actual backend calls
export const authAPI = {
  login: async (credentials) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: {
            id: 1,
            email: credentials.email,
            name: 'John Doe',
            role: 'student'
          },
          token: 'mock-jwt-token'
        });
      }, 1000);
    });
  },

  register: async (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: {
            id: Date.now(),
            ...userData
          },
          token: 'mock-jwt-token'
        });
      }, 1000);
    });
  },

  verifyToken: async (token) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: 1,
          email: 'john@example.com',
          name: 'John Doe',
          role: 'student'
        });
      }, 500);
    });
  }
};

export const jobsAPI = {
  getAll: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            title: 'Software Engineer',
            company: 'Tech Corp',
            location: 'Bangalore',
            type: 'Full-time',
            salary: '₹12-15 LPA',
            description: 'We are looking for a skilled software engineer...',
            requirements: ['React', 'Node.js', 'MongoDB'],
            postedDate: '2024-01-15',
            deadline: '2024-02-15'
          }
        ]);
      }, 1000);
    });
  },

  create: async (jobData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ...jobData, id: Date.now() });
      }, 1000);
    });
  }
};

export const applicationsAPI = {
  apply: async (jobId, resume) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: Date.now(),
          jobId,
          status: 'pending',
          appliedDate: new Date().toISOString()
        });
      }, 1000);
    });
  },

  getByStudent: async (studentId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            jobId: 1,
            jobTitle: 'Software Engineer',
            company: 'Tech Corp',
            status: 'pending',
            appliedDate: '2024-01-20'
          }
        ]);
      }, 1000);
    });
  }
};