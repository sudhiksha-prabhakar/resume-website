import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    // Only apply on fine pointer devices (desktops)
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let animFrameId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }
    };

    // Smooth ring follower using requestAnimationFrame loop without React re-renders
    const render = () => {
      ringX += (mouseX - ringX) * 0.25;
      ringY += (mouseY - ringY) * 0.25;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 14}px, ${ringY - 14}px, 0)`;
      }

      animFrameId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    animFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden hidden md:block">
      {/* Precision dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-amber-500 rounded-full mix-blend-difference pointer-events-none transition-opacity duration-200"
        style={{ willChange: 'transform' }}
      />

      {/* Trailing follower ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-7 h-7 border border-amber-500/70 rounded-full pointer-events-none transition-opacity duration-200"
        style={{ willChange: 'transform' }}
      />
    </div>
  );
}
