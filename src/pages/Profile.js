// src/pages/Profile.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

function Profile() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [profileData, setProfileData] = useState({
    personal: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      gender: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      linkedin: '',
      portfolio: ''
    },
    education: [
      {
        id: 1,
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        gpa: '',
        currentlyEnrolled: false,
        description: ''
      }
    ],
    experience: [
      {
        id: 1,
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        currentlyWorking: false,
        description: ''
      }
    ],
    skills: {
      technical: [],
      soft: [],
      languages: [],
      certifications: []
    },
    preferences: {
      jobTypes: [],
      locations: [],
      salary: '',
      remote: false,
      relocation: false
    }
  });

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      const mockProfileData = {
        personal: {
          firstName: 'John',
          lastName: 'Doe',
          email: user?.email || 'john.doe@student.edu',
          phone: '+1 (555) 123-4567',
          dateOfBirth: '2000-05-15',
          gender: 'male',
          address: '123 University Ave',
          city: 'College Town',
          state: 'CA',
          zipCode: '12345',
          linkedin: 'linkedin.com/in/johndoe',
          portfolio: 'johndoe.dev'
        },
        education: [
          {
            id: 1,
            institution: 'State University',
            degree: 'Bachelor of Technology',
            field: 'Computer Science',
            startDate: '2020-08-01',
            endDate: '2024-05-01',
            gpa: '3.8',
            currentlyEnrolled: true,
            description: 'Specialized in Web Development and Machine Learning'
          }
        ],
        experience: [
          {
            id: 1,
            company: 'Tech Startup Inc',
            position: 'Software Development Intern',
            startDate: '2023-06-01',
            endDate: '2023-08-31',
            currentlyWorking: false,
            description: 'Developed full-stack web applications using React and Node.js'
          }
        ],
        skills: {
          technical: ['JavaScript', 'React', 'Node.js', 'Python', 'MongoDB', 'Git'],
          soft: ['Communication', 'Teamwork', 'Problem Solving', 'Leadership'],
          languages: [
            { language: 'English', proficiency: 'Native' },
            { language: 'Spanish', proficiency: 'Intermediate' }
          ],
          certifications: ['AWS Certified Developer', 'Google Cloud Associate']
        },
        preferences: {
          jobTypes: ['Full-time', 'Internship'],
          locations: ['San Francisco', 'New York', 'Remote'],
          salary: '80000',
          remote: true,
          relocation: true
        }
      };
      setProfileData(mockProfileData);
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (section, field, value) => {
    setProfileData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleArrayChange = (section, index, field, value) => {
    setProfileData(prev => ({
      ...prev,
      [section]: prev[section].map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const handleSkillChange = (category, skills) => {
    setProfileData(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: skills
      }
    }));
  };

  const addEducation = () => {
    setProfileData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: Date.now(),
          institution: '',
          degree: '',
          field: '',
          startDate: '',
          endDate: '',
          gpa: '',
          currentlyEnrolled: false,
          description: ''
        }
      ]
    }));
  };

  const removeEducation = (id) => {
    setProfileData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const addExperience = () => {
    setProfileData(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: Date.now(),
          company: '',
          position: '',
          startDate: '',
          endDate: '',
          currentlyWorking: false,
          description: ''
        }
      ]
    }));
  };

  const removeExperience = (id) => {
    setProfileData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.expId !== id)
    }));
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        alert('Please upload a PDF file');
        return;
      }
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        alert('File size must be less than 5MB');
        return;
      }
      setResumeFile(file);
      
      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            alert('Resume uploaded successfully!');
            setUploadProgress(0);
          }, 500);
        }
      }, 100);
    }
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const calculateProfileCompletion = () => {
    let completedFields = 0;
    let totalFields = 0;

    // Personal info
    Object.values(profileData.personal).forEach(value => {
      totalFields++;
      if (value) completedFields++;
    });

    // Education
    profileData.education.forEach(edu => {
      Object.values(edu).forEach(value => {
        if (typeof value !== 'boolean') {
          totalFields++;
          if (value) completedFields++;
        }
      });
    });

    // Experience
    profileData.experience.forEach(exp => {
      Object.values(exp).forEach(value => {
        if (typeof value !== 'boolean') {
          totalFields++;
          if (value) completedFields++;
        }
      });
    });

    // Skills
    Object.values(profileData.skills).forEach(skillArray => {
      totalFields++;
      if (skillArray.length > 0) completedFields++;
    });

    return Math.round((completedFields / totalFields) * 100);
  };

  const profileCompletion = calculateProfileCompletion();

  if (loading && !isEditing) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your personal information and career preferences</p>
      </div>

      {/* Profile Completion */}
      <div className="profile-completion">
        <div className="completion-header">
          <h3>Profile Completion</h3>
          <span className="completion-percentage">{profileCompletion}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${profileCompletion}%` }}
          ></div>
        </div>
        <div className="profile-steps">
          <div className={`profile-step ${profileData.personal.firstName ? 'step-complete' : 'step-incomplete'}`}>
            <span className="step-icon">
              {profileData.personal.firstName ? '✅' : '⭕'}
            </span>
            <span>Personal Information</span>
          </div>
          <div className={`profile-step ${profileData.education[0].institution ? 'step-complete' : 'step-incomplete'}`}>
            <span className="step-icon">
              {profileData.education[0].institution ? '✅' : '⭕'}
            </span>
            <span>Education</span>
          </div>
          <div className={`profile-step ${profileData.skills.technical.length > 0 ? 'step-complete' : 'step-incomplete'}`}>
            <span className="step-icon">
              {profileData.skills.technical.length > 0 ? '✅' : '⭕'}
            </span>
            <span>Skills</span>
          </div>
          <div className={`profile-step ${resumeFile ? 'step-complete' : 'step-incomplete'}`}>
            <span className="step-icon">
              {resumeFile ? '✅' : '⭕'}
            </span>
            <span>Resume Upload</span>
          </div>
        </div>
      </div>

      <div className="profile-content">
        {/* Sidebar */}
        <div className="profile-sidebar">
          <div className="profile-avatar">
            {profileData.personal.firstName ? profileData.personal.firstName[0] + profileData.personal.lastName[0] : 'JD'}
          </div>
          <div className="profile-info">
            <h2>{profileData.personal.firstName} {profileData.personal.lastName}</h2>
            <p className="profile-email">{profileData.personal.email}</p>
            <p className="profile-role">Student</p>
          </div>

          <nav className="profile-nav">
            <button 
              className={`nav-item ${activeTab === 'personal' ? 'active' : ''}`}
              onClick={() => setActiveTab('personal')}
            >
              👤 Personal Info
            </button>
            <button 
              className={`nav-item ${activeTab === 'education' ? 'active' : ''}`}
              onClick={() => setActiveTab('education')}
            >
              🎓 Education
            </button>
            <button 
              className={`nav-item ${activeTab === 'experience' ? 'active' : ''}`}
              onClick={() => setActiveTab('experience')}
            >
              💼 Experience
            </button>
            <button 
              className={`nav-item ${activeTab === 'skills' ? 'active' : ''}`}
              onClick={() => setActiveTab('skills')}
            >
              ⚡ Skills
            </button>
            <button 
              className={`nav-item ${activeTab === 'preferences' ? 'active' : ''}`}
              onClick={() => setActiveTab('preferences')}
            >
              ⚙️ Preferences
            </button>
            <button 
              className={`nav-item ${activeTab === 'resume' ? 'active' : ''}`}
              onClick={() => setActiveTab('resume')}
            >
              📄 Resume
            </button>
          </nav>

          <div className="profile-actions">
            {isEditing ? (
              <>
                <button 
                  className="btn btn-primary save-btn"
                  onClick={handleSaveProfile}
                  disabled={loading}
                >
                  {loading ? 'Saving...' : '💾 Save Changes'}
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={() => setIsEditing(false)}
                  disabled={loading}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button 
                className="btn btn-primary"
                onClick={() => setIsEditing(true)}
              >
                ✏️ Edit Profile
              </button>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="profile-main">
          {activeTab === 'personal' && (
            <PersonalInfoTab 
              data={profileData.personal}
              isEditing={isEditing}
              onChange={(field, value) => handleInputChange('personal', field, value)}
            />
          )}

          {activeTab === 'education' && (
            <EducationTab 
              data={profileData.education}
              isEditing={isEditing}
              onChange={handleArrayChange}
              onAdd={addEducation}
              onRemove={removeEducation}
            />
          )}

          {activeTab === 'experience' && (
            <ExperienceTab 
              data={profileData.experience}
              isEditing={isEditing}
              onChange={handleArrayChange}
              onAdd={addExperience}
              onRemove={removeExperience}
            />
          )}

          {activeTab === 'skills' && (
            <SkillsTab 
              data={profileData.skills}
              isEditing={isEditing}
              onChange={handleSkillChange}
            />
          )}

          {activeTab === 'preferences' && (
            <PreferencesTab 
              data={profileData.preferences}
              isEditing={isEditing}
              onChange={(field, value) => handleInputChange('preferences', field, value)}
            />
          )}

          {activeTab === 'resume' && (
            <ResumeTab 
              resumeFile={resumeFile}
              uploadProgress={uploadProgress}
              onFileUpload={handleFileUpload}
              isEditing={isEditing}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// Sub-components for each tab
function PersonalInfoTab({ data, isEditing, onChange }) {
  return (
    <div className="profile-section">
      <h3>Personal Information</h3>
      <div className="form-grid">
        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            value={data.firstName}
            onChange={(e) => onChange('firstName', e.target.value)}
            disabled={!isEditing}
          />
        </div>
        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            value={data.lastName}
            onChange={(e) => onChange('lastName', e.target.value)}
            disabled={!isEditing}
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => onChange('email', e.target.value)}
            disabled={!isEditing}
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            disabled={!isEditing}
          />
        </div>
        <div className="form-group">
          <label>Date of Birth</label>
          <input
            type="date"
            value={data.dateOfBirth}
            onChange={(e) => onChange('dateOfBirth', e.target.value)}
            disabled={!isEditing}
          />
        </div>
        <div className="form-group">
          <label>Gender</label>
          <select
            value={data.gender}
            onChange={(e) => onChange('gender', e.target.value)}
            disabled={!isEditing}
          >
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer-not-to-say">Prefer not to say</option>
          </select>
        </div>
        <div className="form-group full-width">
          <label>Address</label>
          <input
            type="text"
            value={data.address}
            onChange={(e) => onChange('address', e.target.value)}
            disabled={!isEditing}
          />
        </div>
        <div className="form-group">
          <label>City</label>
          <input
            type="text"
            value={data.city}
            onChange={(e) => onChange('city', e.target.value)}
            disabled={!isEditing}
          />
        </div>
        <div className="form-group">
          <label>State</label>
          <input
            type="text"
            value={data.state}
            onChange={(e) => onChange('state', e.target.value)}
            disabled={!isEditing}
          />
        </div>
        <div className="form-group">
          <label>ZIP Code</label>
          <input
            type="text"
            value={data.zipCode}
            onChange={(e) => onChange('zipCode', e.target.value)}
            disabled={!isEditing}
          />
        </div>
        <div className="form-group">
          <label>LinkedIn</label>
          <input
            type="url"
            value={data.linkedin}
            onChange={(e) => onChange('linkedin', e.target.value)}
            disabled={!isEditing}
            placeholder="linkedin.com/in/username"
          />
        </div>
        <div className="form-group">
          <label>Portfolio</label>
          <input
            type="url"
            value={data.portfolio}
            onChange={(e) => onChange('portfolio', e.target.value)}
            disabled={!isEditing}
            placeholder="yourportfolio.com"
          />
        </div>
      </div>
    </div>
  );
}

function EducationTab({ data, isEditing, onChange, onAdd, onRemove }) {
  return (
    <div className="profile-section">
      <div className="section-header">
        <h3>Education</h3>
        {isEditing && (
          <button className="btn btn-secondary btn-sm" onClick={onAdd}>
            + Add Education
          </button>
        )}
      </div>
      
      {data.map((edu, index) => (
        <div key={edu.id} className="education-item">
          {isEditing && data.length > 1 && (
            <button 
              className="remove-btn"
              onClick={() => onRemove(edu.id)}
            >
              🗑️
            </button>
          )}
          
          <div className="form-grid">
            <div className="form-group">
              <label>Institution</label>
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => onChange('education', index, 'institution', e.target.value)}
                disabled={!isEditing}
                placeholder="University Name"
              />
            </div>
            <div className="form-group">
              <label>Degree</label>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => onChange('education', index, 'degree', e.target.value)}
                disabled={!isEditing}
                placeholder="Bachelor of Technology"
              />
            </div>
            <div className="form-group">
              <label>Field of Study</label>
              <input
                type="text"
                value={edu.field}
                onChange={(e) => onChange('education', index, 'field', e.target.value)}
                disabled={!isEditing}
                placeholder="Computer Science"
              />
            </div>
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                value={edu.startDate}
                onChange={(e) => onChange('education', index, 'startDate', e.target.value)}
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                value={edu.endDate}
                onChange={(e) => onChange('education', index, 'endDate', e.target.value)}
                disabled={!isEditing || edu.currentlyEnrolled}
              />
            </div>
            <div className="form-group">
              <label>GPA</label>
              <input
                type="text"
                value={edu.gpa}
                onChange={(e) => onChange('education', index, 'gpa', e.target.value)}
                disabled={!isEditing}
                placeholder="4.0"
              />
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={edu.currentlyEnrolled}
                  onChange={(e) => onChange('education', index, 'currentlyEnrolled', e.target.checked)}
                  disabled={!isEditing}
                />
                Currently Enrolled
              </label>
            </div>
            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                value={edu.description}
                onChange={(e) => onChange('education', index, 'description', e.target.value)}
                disabled={!isEditing}
                placeholder="Describe your coursework, achievements, or relevant projects..."
                rows="3"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ExperienceTab({ data, isEditing, onChange, onAdd, onRemove }) {
  return (
    <div className="profile-section">
      <div className="section-header">
        <h3>Work Experience</h3>
        {isEditing && (
          <button className="btn btn-secondary btn-sm" onClick={onAdd}>
            + Add Experience
          </button>
        )}
      </div>
      
      {data.map((exp, index) => (
        <div key={exp.id} className="experience-item">
          {isEditing && data.length > 1 && (
            <button 
              className="remove-btn"
              onClick={() => onRemove(exp.id)}
            >
              🗑️
            </button>
          )}
          
          <div className="form-grid">
            <div className="form-group">
              <label>Company</label>
              <input
                type="text"
                value={exp.company}
                onChange={(e) => onChange('experience', index, 'company', e.target.value)}
                disabled={!isEditing}
                placeholder="Company Name"
              />
            </div>
            <div className="form-group">
              <label>Position</label>
              <input
                type="text"
                value={exp.position}
                onChange={(e) => onChange('experience', index, 'position', e.target.value)}
                disabled={!isEditing}
                placeholder="Job Title"
              />
            </div>
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                value={exp.startDate}
                onChange={(e) => onChange('experience', index, 'startDate', e.target.value)}
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                value={exp.endDate}
                onChange={(e) => onChange('experience', index, 'endDate', e.target.value)}
                disabled={!isEditing || exp.currentlyWorking}
              />
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={exp.currentlyWorking}
                  onChange={(e) => onChange('experience', index, 'currentlyWorking', e.target.checked)}
                  disabled={!isEditing}
                />
                I currently work here
              </label>
            </div>
            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                value={exp.description}
                onChange={(e) => onChange('experience', index, 'description', e.target.value)}
                disabled={!isEditing}
                placeholder="Describe your responsibilities and achievements..."
                rows="4"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SkillsTab({ data, isEditing, onChange }) {
  const [newSkill, setNewSkill] = useState('');
  const [newLanguage, setNewLanguage] = useState({ language: '', proficiency: '' });
  const [newCertification, setNewCertification] = useState('');

  const addSkill = (category) => {
    if (newSkill.trim() && !data[category].includes(newSkill.trim())) {
      onChange(category, [...data[category], newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (category, skill) => {
    onChange(category, data[category].filter(s => s !== skill));
  };

  const addLanguage = () => {
    if (newLanguage.language.trim() && newLanguage.proficiency) {
      onChange('languages', [...data.languages, { ...newLanguage }]);
      setNewLanguage({ language: '', proficiency: '' });
    }
  };

  const removeLanguage = (language) => {
    onChange('languages', data.languages.filter(l => l.language !== language));
  };

  const addCertification = () => {
    if (newCertification.trim() && !data.certifications.includes(newCertification.trim())) {
      onChange('certifications', [...data.certifications, newCertification.trim()]);
      setNewCertification('');
    }
  };

  const removeCertification = (certification) => {
    onChange('certifications', data.certifications.filter(c => c !== certification));
  };

  return (
    <div className="profile-section">
      <h3>Skills & Certifications</h3>

      {/* Technical Skills */}
      <div className="skills-category">
        <h4>Technical Skills</h4>
        <div className="skills-list">
          {data.technical.map(skill => (
            <span key={skill} className="skill-tag">
              {skill}
              {isEditing && (
                <button onClick={() => removeSkill('technical', skill)}>×</button>
              )}
            </span>
          ))}
        </div>
        {isEditing && (
          <div className="add-skill">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add technical skill"
              onKeyPress={(e) => e.key === 'Enter' && addSkill('technical')}
            />
            <button onClick={() => addSkill('technical')}>Add</button>
          </div>
        )}
      </div>

      {/* Soft Skills */}
      <div className="skills-category">
        <h4>Soft Skills</h4>
        <div className="skills-list">
          {data.soft.map(skill => (
            <span key={skill} className="skill-tag">
              {skill}
              {isEditing && (
                <button onClick={() => removeSkill('soft', skill)}>×</button>
              )}
            </span>
          ))}
        </div>
        {isEditing && (
          <div className="add-skill">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add soft skill"
              onKeyPress={(e) => e.key === 'Enter' && addSkill('soft')}
            />
            <button onClick={() => addSkill('soft')}>Add</button>
          </div>
        )}
      </div>

      {/* Languages */}
      <div className="skills-category">
        <h4>Languages</h4>
        <div className="languages-list">
          {data.languages.map((lang, index) => (
            <div key={index} className="language-item">
              <span className="language-name">{lang.language}</span>
              <span className="language-proficiency">({lang.proficiency})</span>
              {isEditing && (
                <button onClick={() => removeLanguage(lang.language)}>×</button>
              )}
            </div>
          ))}
        </div>
        {isEditing && (
          <div className="add-language">
            <input
              type="text"
              value={newLanguage.language}
              onChange={(e) => setNewLanguage({ ...newLanguage, language: e.target.value })}
              placeholder="Language"
            />
            <select
              value={newLanguage.proficiency}
              onChange={(e) => setNewLanguage({ ...newLanguage, proficiency: e.target.value })}
            >
              <option value="">Proficiency</option>
              <option value="Basic">Basic</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Native">Native</option>
            </select>
            <button onClick={addLanguage}>Add</button>
          </div>
        )}
      </div>

      {/* Certifications */}
      <div className="skills-category">
        <h4>Certifications</h4>
        <div className="certifications-list">
          {data.certifications.map(cert => (
            <div key={cert} className="certification-item">
              <span>{cert}</span>
              {isEditing && (
                <button onClick={() => removeCertification(cert)}>×</button>
              )}
            </div>
          ))}
        </div>
        {isEditing && (
          <div className="add-certification">
            <input
              type="text"
              value={newCertification}
              onChange={(e) => setNewCertification(e.target.value)}
              placeholder="Add certification"
              onKeyPress={(e) => e.key === 'Enter' && addCertification()}
            />
            <button onClick={addCertification}>Add</button>
          </div>
        )}
      </div>
    </div>
  );
}

function PreferencesTab({ data, isEditing, onChange }) {
  const jobTypes = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Freelance'];
  const locations = ['Remote', 'New York', 'San Francisco', 'Chicago', 'Austin', 'Boston', 'Seattle'];

  const toggleJobType = (type) => {
    const currentTypes = data.jobTypes || [];
    if (currentTypes.includes(type)) {
      onChange('jobTypes', currentTypes.filter(t => t !== type));
    } else {
      onChange('jobTypes', [...currentTypes, type]);
    }
  };

  const toggleLocation = (location) => {
    const currentLocations = data.locations || [];
    if (currentLocations.includes(location)) {
      onChange('locations', currentLocations.filter(l => l !== location));
    } else {
      onChange('locations', [...currentLocations, location]);
    }
  };

  return (
    <div className="profile-section">
      <h3>Job Preferences</h3>
      
      <div className="preferences-grid">
        {/* Job Types */}
        <div className="preference-category">
          <h4>Preferred Job Types</h4>
          <div className="preference-options">
            {jobTypes.map(type => (
              <label key={type} className="preference-option">
                <input
                  type="checkbox"
                  checked={data.jobTypes.includes(type)}
                  onChange={() => toggleJobType(type)}
                  disabled={!isEditing}
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Locations */}
        <div className="preference-category">
          <h4>Preferred Locations</h4>
          <div className="preference-options">
            {locations.map(location => (
              <label key={location} className="preference-option">
                <input
                  type="checkbox"
                  checked={data.locations.includes(location)}
                  onChange={() => toggleLocation(location)}
                  disabled={!isEditing}
                />
                <span>{location}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Salary & Preferences */}
        <div className="preference-category full-width">
          <h4>Salary & Work Preferences</h4>
          <div className="form-grid">
            <div className="form-group">
              <label>Expected Salary (Annual)</label>
              <div className="salary-input">
                <span className="currency">$</span>
                <input
                  type="number"
                  value={data.salary}
                  onChange={(e) => onChange('salary', e.target.value)}
                  disabled={!isEditing}
                  placeholder="75000"
                />
              </div>
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={data.remote}
                  onChange={(e) => onChange('remote', e.target.checked)}
                  disabled={!isEditing}
                />
                Open to Remote Work
              </label>
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={data.relocation}
                  onChange={(e) => onChange('relocation', e.target.checked)}
                  disabled={!isEditing}
                />
                Willing to Relocate
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResumeTab({ resumeFile, uploadProgress, onFileUpload, isEditing }) {
  return (
    <div className="profile-section">
      <h3>Resume Management</h3>
      
      <div className="resume-upload">
        <div className="upload-icon">📄</div>
        <h4>Upload Your Resume</h4>
        <p>Upload your resume in PDF format (max 5MB)</p>
        
        {isEditing ? (
          <>
            <input
              type="file"
              id="resume-upload"
              accept=".pdf"
              onChange={onFileUpload}
              style={{ display: 'none' }}
            />
            <label htmlFor="resume-upload" className="btn btn-primary">
              Choose File
            </label>
            
            {uploadProgress > 0 && (
              <div className="upload-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                <span>{uploadProgress}%</span>
              </div>
            )}
          </>
        ) : (
          <p className="text-muted">Switch to edit mode to upload a new resume</p>
        )}
      </div>

      {resumeFile && (
        <div className="resume-preview">
          <h4>Current Resume</h4>
          <div className="resume-info">
            <div className="resume-details">
              <span className="resume-name">{resumeFile.name}</span>
              <span className="resume-size">
                {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
              </span>
            </div>
            <div className="resume-actions">
              <button className="btn btn-secondary btn-sm">Download</button>
              <button className="btn btn-primary btn-sm">View</button>
            </div>
          </div>
        </div>
      )}

      <div className="resume-tips">
        <h4>Resume Tips</h4>
        <ul>
          <li>Keep your resume updated with recent experiences and skills</li>
          <li>Use clear, professional formatting</li>
          <li>Highlight relevant projects and achievements</li>
          <li>Tailor your resume for specific job applications</li>
        </ul>
      </div>
    </div>
  );
}

export default Profile;