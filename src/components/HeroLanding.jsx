import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const NAV_LINKS = ['Gallery', 'Styles', 'API', 'Pricing', 'Blog'];
const VIDEO_SRC = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_080827_a9e5ad52-b6ee-4e79-b393-d936f179cfd7.mp4';

const LogoMark = () => (
  <svg width="44" height="26" viewBox="0 0 44 26" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="3" width="14" height="20" rx="3" fill="white"/>
    <rect x="16" y="3" width="12" height="20" rx="3" fill="white"/>
    <rect x="30" y="3" width="14" height="20" rx="3" fill="white"/>
  </svg>
);

const HeroLanding = ({ onLogin }) => {
  const [mounted, setMounted] = useState(false);
  const [framesReady, setFramesReady] = useState(false);

  const videoRef = useRef(null);
  const videoBgRef = useRef(null);
  const displayCanvasRef = useRef(null);
  const framesRef = useRef([]);

  // Effect 1 — Frame capture (boomerang setup)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let capturing = true;
    let lastTime = -1;
    const MAX_WIDTH = 960;
    const frames = [];
    let rafId;

    const captureFrame = () => {
      if (!capturing || video.readyState < 2 || video.currentTime === lastTime) {
        if (capturing) {
          if (video.requestVideoFrameCallback) {
            video.requestVideoFrameCallback(captureFrame);
          } else {
            rafId = requestAnimationFrame(captureFrame);
          }
        }
        return;
      }

      lastTime = video.currentTime;
      const scale = Math.min(1, MAX_WIDTH / video.videoWidth);
      const w = video.videoWidth * scale;
      const h = video.videoHeight * scale;

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, w, h);
        frames.push(canvas);
      }

      if (capturing) {
        if (video.requestVideoFrameCallback) {
          video.requestVideoFrameCallback(captureFrame);
        } else {
          rafId = requestAnimationFrame(captureFrame);
        }
      }
    };

    const startCapture = () => {
      video.play().catch(() => {});
      if (video.requestVideoFrameCallback) {
        video.requestVideoFrameCallback(captureFrame);
      } else {
        rafId = requestAnimationFrame(captureFrame);
      }
    };

    const handleEnded = () => {
      capturing = false;
      framesRef.current = frames;
      setFramesReady(true);
    };

    video.addEventListener('loadedmetadata', startCapture);
    video.addEventListener('ended', handleEnded);

    if (video.readyState >= 1) {
      startCapture();
    }

    return () => {
      capturing = false;
      cancelAnimationFrame(rafId);
      video.removeEventListener('loadedmetadata', startCapture);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  // Effect 2 — Boomerang render
  useEffect(() => {
    if (!framesReady) return;
    
    const displayCanvas = displayCanvasRef.current;
    const frames = framesRef.current;
    if (!displayCanvas || frames.length === 0) return;

    displayCanvas.width = frames[0].width;
    displayCanvas.height = frames[0].height;
    const ctx = displayCanvas.getContext('2d');

    let index = 0;
    let direction = 1;
    let last = performance.now();
    const interval = 1000 / 30; // 30fps
    let rafId;

    const render = (now) => {
      if (now - last >= interval) {
        if (ctx && frames[index]) {
          ctx.drawImage(frames[index], 0, 0);
        }
        last = now;
        index += direction;
        
        if (index >= frames.length - 1) {
          index = frames.length - 1;
          direction = -1;
        } else if (index <= 0) {
          index = 0;
          direction = 1;
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [framesReady]);

  // Effect 3 — Parallax mouse tracking (gsap)
  useEffect(() => {
    const strength = 20;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId;

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    const handleMouseMove = (e) => {
      targetX = ((e.clientX - cx) / cx) * strength;
      targetY = ((e.clientY - cy) / cy) * strength;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const updateParallax = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      
      if (videoBgRef.current) {
        gsap.set(videoBgRef.current, { x: currentX, y: currentY });
      }
      
      rafId = requestAnimationFrame(updateParallax);
    };

    rafId = requestAnimationFrame(updateParallax);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Mount effect
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-body overflow-x-hidden relative">
      {/* Video background layer */}
      <div ref={videoBgRef} className="fixed top-0 left-0 w-full h-full z-0 scale-[1.08] origin-center">
        <video 
          ref={videoRef}
          src={VIDEO_SRC} 
          muted 
          playsInline 
          preload="auto" 
          crossOrigin="anonymous" 
          className="w-full h-full object-cover" 
          style={{ display: framesReady ? 'none' : 'block' }} 
        />
        <canvas 
          ref={displayCanvasRef} 
          className="w-full h-full object-cover" 
          style={{ display: framesReady ? 'block' : 'none' }} 
        />
      </div>

      {/* Hero title */}
      <div 
        className={`fixed left-0 right-0 z-20 w-full px-4 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} 
        style={{ top: '126px' }}
      >
        <h1 className="hero-title select-none">SkillLoop</h1>
      </div>

      {/* Nav */}
      <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50 whitespace-nowrap">
        <div className="liquid-glass flex items-center gap-6 rounded px-4 py-2.5">
          <LogoMark />
          <div className="flex items-center gap-5">
            {NAV_LINKS.map(link => (
              <a key={link} href="#" className="text-sm font-body font-light text-white/70 hover:text-white transition-colors duration-200">
                {link}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3 ml-4">
            <button onClick={onLogin} className="text-sm font-body font-light text-white/70 hover:text-white transition-colors duration-200">
              Sign in
            </button>
            <button onClick={onLogin} className="liquid-glass-strong text-sm font-body font-medium text-white rounded px-4 py-1.5 transition-all duration-200 hover:scale-[1.04] hover:shadow-[0_0_16px_2px_rgba(255,255,255,0.12)] active:scale-[0.97]">
              Start learning
            </button>
          </div>
        </div>
      </nav>

      {/* Bottom row */}
      <div className={`fixed bottom-12 left-0 right-0 px-10 flex items-end justify-between z-20 transition-all duration-1000 delay-300 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        <p className="text-sm font-body font-light text-white/75 max-w-[220px] leading-relaxed">
          SkillLoop understands context, composition, and style like a creative director would.
        </p>
        
        <div className="absolute left-1/2 -translate-x-1/2 bottom-0 flex items-center gap-3">
          <button onClick={onLogin} className="group relative bg-white text-black text-sm font-body font-medium rounded px-6 py-3 overflow-hidden active:scale-[0.97] transition-all duration-200 shadow-[0_0_0_0_rgba(255,255,255,0)] hover:shadow-[0_0_24px_4px_rgba(255,255,255,0.25)] hover:scale-[1.03]">
            <span className="relative z-10">Start learning</span>
            <span className="absolute inset-0 bg-gradient-to-b from-white to-white/85 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          </button>
          <button className="liquid-glass group text-white text-sm font-body font-medium rounded px-6 py-3 active:scale-[0.97] transition-all duration-200 hover:scale-[1.03] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_0_20px_2px_rgba(255,255,255,0.07)]">
            See templates
          </button>
        </div>

        <p className="text-sm font-body font-light text-white/75 max-w-[220px] leading-relaxed text-right">
          Describe what you see in your head — get skills that actually match.
        </p>
      </div>
    </div>
  );
};

export default HeroLanding;
