import { useState, useEffect } from 'react';

export const useParallax = (intensity = 5) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [cardPosition, setCardPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      // Calculate position relative to center of screen (-1 to 1)
      const x = (clientX - centerX) / centerX;
      const y = (clientY - centerY) / centerY;
      
      setPosition({ x, y });
      
      // Smooth the movement for the card
      requestAnimationFrame(() => {
        setCardPosition(prev => ({
          x: prev.x + (x * intensity - prev.x) * 0.1,
          y: prev.y + (y * intensity - prev.y) * 0.1
        }));
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [intensity]);

  return {
    transform: `perspective(1000px) 
                rotateX(${cardPosition.y * -1}deg) 
                rotateY(${cardPosition.x}deg)
                translate3d(0, 0, 0)`,
    transition: 'transform 0.1s ease-out',
  };
};
