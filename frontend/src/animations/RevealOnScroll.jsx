import React, { useState, useEffect, useRef } from 'react';

const useScrollReveal = (delay = 0) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.unobserve(ref.current);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return { ref, isVisible };
};

export const RevealOnScroll = ({ children, className = '', animation = 'fade-up', delay = 0 }) => {
  const { ref, isVisible } = useScrollReveal(delay);
  
  const getAnimationClasses = () => {
    switch(animation) {
      case 'fade-up': return isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12';
      case 'fade-in': return isVisible ? 'opacity-100' : 'opacity-0';
      default: return isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8';
    }
  };

  return (
    <div ref={ref} className={`transition-all duration-1000 ease-out ${getAnimationClasses()} ${className}`}>
      {children}
    </div>
  );
};