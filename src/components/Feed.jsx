import React, { useState, useEffect, useRef } from 'react';
import Flashcard from './Flashcard';

const Feed = ({ userName, onCardComplete, lessons = [], completedCardIds = new Set() }) => {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const feedRef = useRef(null);

  // Handle intersection observer to determine which card is currently in view
  useEffect(() => {
    const observerOptions = {
      root: feedRef.current,
      rootMargin: '0px',
      threshold: 0.6 // Trigger when 60% of card is visible
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // get index from data attribute
          const index = parseInt(entry.target.getAttribute('data-index'), 10);
          setActiveCardIndex(index);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // observe all flashcard wrappers
    const children = document.querySelectorAll('.flashcard-wrapper');
    children.forEach(child => observer.observe(child));

    return () => observer.disconnect();
  }, [lessons]);

  return (
    <div className="feed-container" ref={feedRef}>
      <div style={{ textAlign: 'center', paddingTop: '100px', paddingBottom: '20px', fontSize: '1.2rem', fontWeight: 'bold' }}>
        Hello, {userName}
      </div>
      {lessons.map((lesson, index) => {
        // A card is unlocked if it's the first card, or the previous card is completed
        const isUnlocked = index === 0 || completedCardIds.has(lessons[index - 1].id);
        const isCompleted = completedCardIds.has(lesson.id);

        return (
          <div key={lesson.id} data-index={index} className="observer-target">
            <Flashcard 
              lesson={lesson} 
              isActive={index === activeCardIndex} 
              isUnlocked={isUnlocked}
              isCompleted={isCompleted}
              isLast={index === lessons.length - 1}
              onComplete={() => onCardComplete(lesson.id)}
              onNext={() => {
                const nextCard = document.querySelector(`[data-index="${index + 1}"]`);
                if (nextCard) {
                  nextCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export default Feed;
