import React from 'react';
import { Home, Compass, User } from 'lucide-react';

const BottomNavigation = ({ activeTab, setActiveTab }) => {
  return (
    <div className="bottom-nav glass-panel">
      <button 
        className={`nav-item ${activeTab === 'learn' ? 'active' : ''}`}
        onClick={() => setActiveTab('learn')}
      >
        <Home size={24} />
        <span>Learn</span>
      </button>
      <button 
        className={`nav-item ${activeTab === 'discover' ? 'active' : ''}`}
        onClick={() => setActiveTab('discover')}
      >
        <Compass size={24} />
        <span>Discover</span>
      </button>
      <button 
        className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
        onClick={() => setActiveTab('profile')}
      >
        <User size={24} />
        <span>Profile</span>
      </button>
    </div>
  );
};

export default BottomNavigation;
