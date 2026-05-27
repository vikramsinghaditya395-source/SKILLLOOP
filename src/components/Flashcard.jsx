import React, { useState, useEffect } from 'react';
import { Hand, CheckCircle, Lock } from 'lucide-react';

const Flashcard = ({ lesson, isActive, onComplete, onNext, isUnlocked, isCompleted, isLast }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [canFinish, setCanFinish] = useState(false);

  // Reset flip state when a new card becomes active
  useEffect(() => {
    if (!isActive) {
      setIsFlipped(false);
      setProgress(0);
      setHasCompleted(false);
      setCanFinish(false);
    }
  }, [isActive]);

  // Simulate reading progress when active
  useEffect(() => {
    let interval;
    if (isActive && !hasCompleted && isUnlocked && !isCompleted) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            if (!hasCompleted && !isLast) {
              setHasCompleted(true);
              if (onComplete) onComplete();
            }
            return 100;
          }
          return prev + 0.25; // Fills up over ~40 seconds
        });
      }, 100);
    }
    
    // If it's already completed in the past, fill the bar immediately
    if (isCompleted) {
      setProgress(100);
    }

    return () => clearInterval(interval);
  }, [isActive, hasCompleted, onComplete, isUnlocked, isCompleted, isLast]);

  // 15-second timer for showing the finish button once flipped
  useEffect(() => {
    let timeout;
    if (isFlipped && !hasCompleted && isUnlocked && !isCompleted && !canFinish) {
      timeout = setTimeout(() => {
        setCanFinish(true);
      }, 15000);
    }
    return () => clearTimeout(timeout);
  }, [isFlipped, hasCompleted, isUnlocked, isCompleted, canFinish]);

  const handleTap = () => {
    if (!isUnlocked) return;
    setIsFlipped(prev => !prev);
  };

  const handleNextClick = (e) => {
    e.stopPropagation();
    setHasCompleted(true);
    setProgress(100);
    if (onComplete) onComplete();
    if (onNext) onNext();
  };

  const handleFinishClick = (e) => {
    e.stopPropagation();
    setHasCompleted(true);
    setProgress(100);
    if (onComplete) onComplete();
  };

  return (
    <div className="flashcard-wrapper">
      <div className="flashcard" onClick={handleTap}>
        <div className="flashcard-inner">
          <div className="card-header">
            <span className="card-tag">{lesson.skill}</span>
            {isCompleted && <CheckCircle size={20} color="#34d399" style={{ marginLeft: 'auto' }} />}
          </div>
          
          <div className="card-body">
            {!isUnlocked ? (
              // LOCKED STATE
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.5, textAlign: 'center' }}>
                <Lock size={48} style={{ marginBottom: '15px' }} />
                <h3>Card Locked</h3>
                <p style={{ fontSize: '0.9rem', marginTop: '10px' }}>Read the previous card fully to unlock this one.</p>
              </div>
            ) : !isFlipped ? (
              // FRONT OF CARD
              <>
                <h2 className="card-hook">{lesson.hook}</h2>
                <div className="tap-instruction">
                  <Hand size={18} /> Tap to learn
                </div>
              </>
            ) : (
              // BACK OF CARD
              <>
                <h3 className="card-title">{lesson.title}</h3>
                <p className="card-content">{lesson.content}</p>
                {lesson.example && (
                  <div className="card-example">
                    <strong>Example:</strong> {lesson.example}
                  </div>
                )}
                {lesson.codeSnippet && (
                  <div className="code-snippet">
                    <pre>
                      <code>{lesson.codeSnippet}</code>
                    </pre>
                  </div>
                )}
                {!isCompleted && !isLast && canFinish && (
                  <button className="finish-btn outline-btn" onClick={handleNextClick}>
                    Next ⬇️
                  </button>
                )}
                {!isCompleted && isLast && canFinish && (
                  <button className="finish-btn" onClick={handleFinishClick}>
                    Finish Daily Goal ✔
                  </button>
                )}
              </>
            )}
          </div>

          {/* Progress Bar */}
          <div className="card-progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%`, transition: isCompleted ? 'none' : 'width 0.1s linear' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
