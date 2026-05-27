import React from 'react';
import { Flame, ChevronDown, Moon, Sun } from 'lucide-react';

const TopNavigation = ({ isLightMode, toggleTheme, streak, cardsReadToday }) => {
  return (
    <div className="top-nav glass-panel">
      <div className="skill-selector">
        SkillLoop
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <button 
          onClick={toggleTheme} 
          style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex' }}
        >
          {isLightMode ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <div className="streak-badge" title={`${cardsReadToday}/3 cards read today`}>
          <Flame size={16} fill={cardsReadToday >= 3 ? "#ffffff" : "none"} />
          🔥 {streak} Days
          <span style={{ fontSize: '0.7rem', opacity: 0.8, marginLeft: '4px' }}>
            ({Math.min(cardsReadToday, 3)}/3)
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopNavigation;
