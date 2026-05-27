import React, { useState, useEffect } from 'react';
import './App.css';
import Feed from './components/Feed';
import Discover from './components/Discover';
import TopNavigation from './components/TopNavigation';
import BottomNavigation from './components/BottomNavigation';
import Profile from './components/Profile';
import Auth from './components/Auth';
import { mockLessons } from './data/mockLessons';

function App() {
  const [isLightMode, setIsLightMode] = useState(false);
  const [activeTab, setActiveTab] = useState('learn');
  const [streak, setStreak] = useState(0);
  const [cardsReadToday, setCardsReadToday] = useState(0);
  const [completedCardIds, setCompletedCardIds] = useState(new Set());
  const [dailyLessons, setDailyLessons] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });
  const [profileData, setProfileData] = useState(() => {
    const saved = localStorage.getItem('profileData');
    if (saved) return JSON.parse(saved);
    return {
      name: "Alex Learner",
      nickname: "Al",
      email: "alex@example.com",
      age: "24"
    };
  });

  useEffect(() => {
    localStorage.setItem('isLoggedIn', isLoggedIn);
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('profileData', JSON.stringify(profileData));
  }, [profileData]);

  useEffect(() => {
    // Select exactly 3 diverse lessons for the daily feed
    const selectDailyLessons = () => {
      const skillsUsed = new Set();
      const selected = [];
      const shuffled = [...mockLessons].sort(() => 0.5 - Math.random());
      
      for (const lesson of shuffled) {
        if (!skillsUsed.has(lesson.skill)) {
          selected.push(lesson);
          skillsUsed.add(lesson.skill);
          if (selected.length === 3) break;
        }
      }
      return selected;
    };
    
    setDailyLessons(selectDailyLessons());
  }, []);

  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [isLightMode]);

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
  };

  const handleCardComplete = (cardId) => {
    setCompletedCardIds(prev => {
      if (prev.has(cardId)) return prev; // Ignore duplicates
      
      const newCompleted = new Set(prev);
      newCompleted.add(cardId);
      return newCompleted;
    });
  };

  // Watch for changes in completed cards to update counts and streaks safely
  useEffect(() => {
    setCardsReadToday(completedCardIds.size);
    
    // Exactly when the 3rd unique card is completed, increment the streak
    if (completedCardIds.size === 3) {
      setStreak(prev => prev + 1);
    }
  }, [completedCardIds]);

  if (!isLoggedIn) {
    return <Auth onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="app-container">
      <TopNavigation 
        isLightMode={isLightMode} 
        toggleTheme={toggleTheme} 
        streak={streak}
        cardsReadToday={cardsReadToday}
      />
      
      {activeTab === 'learn' && <Feed userName={profileData.name} onCardComplete={handleCardComplete} lessons={dailyLessons} completedCardIds={completedCardIds} />}
      {activeTab === 'discover' && <Discover />}
      {activeTab === 'profile' && <Profile profileData={profileData} setProfileData={setProfileData} onLogout={() => setIsLoggedIn(false)} />}

      <BottomNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
