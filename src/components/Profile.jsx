import React, { useState } from 'react';
import { User, Mail, Calendar, Save, Edit3, Award, Zap, LogOut } from 'lucide-react';

const Profile = ({ profileData, setProfileData, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Future: Save to backend or localStorage
  };

  return (
    <div className="profile-container" style={{ padding: '20px', paddingTop: '90px', paddingBottom: '110px', height: '100vh', overflowY: 'auto' }}>
      
      {/* Fancy Header */}
      <div className="profile-header glass-panel" style={{ textAlign: 'center', padding: '30px', marginBottom: '25px', position: 'relative', overflow: 'hidden' }}>
        
        {/* Glow effect */}
        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'var(--accent-color)', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.2, zIndex: 0 }}></div>
        <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '150px', height: '150px', background: '#3b82f6', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.15, zIndex: 0 }}></div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="profile-avatar-wrapper">
            <div className="avatar-placeholder">
              {profileData.name.charAt(0) || "U"}
            </div>
          </div>
          
          <h2 style={{ fontSize: '1.8rem', letterSpacing: '-0.5px', marginBottom: '5px' }}>{profileData.name || "Your Profile"}</h2>
          
          <div className="badge">
            <Award size={14} /> Elite Learner
          </div>

          <div className="profile-stats">
            <div className="stat-item">
              <span className="stat-value">12</span>
              <span className="stat-label">Day Streak</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">36</span>
              <span className="stat-label">Cards Read</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">Top 5%</span>
              <span className="stat-label">Rank</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fancy Info Card */}
      <div className="profile-card glass-panel" style={{ padding: '25px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
            <User size={18} color="var(--accent-color)" /> Personal Info
          </h3>
          {!isEditing ? (
            <button onClick={() => setIsEditing(true)} className="icon-btn" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--accent-color)', cursor: 'pointer', padding: '8px', borderRadius: '8px' }}>
              <Edit3 size={16} />
            </button>
          ) : (
            <button onClick={handleSave} className="icon-btn" style={{ background: 'var(--accent-color)', border: 'none', color: '#000', cursor: 'pointer', padding: '8px', borderRadius: '8px' }}>
              <Save size={16} />
            </button>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="profile-field" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem' }}><User size={14} /> Full Name</label>
            {isEditing ? (
              <input type="text" name="name" value={profileData.name} onChange={handleChange} className="profile-input" style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--accent-color)', background: 'rgba(0,0,0,0.3)', color: 'inherit', fontSize: '1rem' }} />
            ) : (
              <div className="profile-value">{profileData.name}</div>
            )}
          </div>

          <div className="profile-field" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem' }}><User size={14} /> Nickname</label>
            {isEditing ? (
              <input type="text" name="nickname" value={profileData.nickname} onChange={handleChange} className="profile-input" style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--accent-color)', background: 'rgba(0,0,0,0.3)', color: 'inherit', fontSize: '1rem' }} />
            ) : (
              <div className="profile-value">{profileData.nickname || "Not set"}</div>
            )}
          </div>

          <div className="profile-field" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem' }}><Mail size={14} /> Email Address</label>
            {isEditing ? (
              <input type="email" name="email" value={profileData.email} onChange={handleChange} className="profile-input" style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--accent-color)', background: 'rgba(0,0,0,0.3)', color: 'inherit', fontSize: '1rem' }} />
            ) : (
              <div className="profile-value">{profileData.email}</div>
            )}
          </div>

          <div className="profile-field" style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem' }}><Calendar size={14} /> Age</label>
            {isEditing ? (
              <input type="number" name="age" value={profileData.age} onChange={handleChange} className="profile-input" style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--accent-color)', background: 'rgba(0,0,0,0.3)', color: 'inherit', fontSize: '1rem' }} />
            ) : (
              <div className="profile-value">{profileData.age}</div>
            )}
          </div>
        </div>

        {isEditing && (
          <button className="finish-btn" onClick={handleSave} style={{ marginTop: '25px' }}>
            Save Changes
          </button>
        )}

        <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <button 
            onClick={onLogout} 
            className="finish-btn outline-btn" 
            style={{ margin: 0, color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.3)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
          >
            <LogOut size={18} /> Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
