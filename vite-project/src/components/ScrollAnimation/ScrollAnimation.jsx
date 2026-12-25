import { useState, useEffect } from 'react';

const ScrollAnimation = ({ children, className, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [element, setElement] = useState(null);

  useEffect(() => {
    if (!element) return;

    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => setIsVisible(true), delay * 1000);
          observer.unobserve(element);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [element, delay]);

  return (
    <div
      ref={setElement}
      className={`${className || ''} ${isVisible ? 'animate-fadeInUp' : 'opacity-0 translate-y-12'}`}
      style={{
        transition: `all 0.35s cubic-bezier(0.22, 0.61, 0.36, 1) ${delay}s`
      }}
    >
      {children}
    </div>
  );
};

export default ScrollAnimation;