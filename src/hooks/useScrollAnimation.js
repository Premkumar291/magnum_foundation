import { useState, useEffect, useRef } from 'react';

export function useScrollAnimation(threshold = 0.2, resetOnExit = true) {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const ref = useRef(null);
  const hasBeenVisible = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      
      if (entry.isIntersecting) {
        // Element is entering view
        setIsVisible(true);
        setIsExiting(false);
        hasBeenVisible.current = true;
      } else if (hasBeenVisible.current && resetOnExit) {
        // Element is leaving view after being visible
        setIsExiting(true);
        // Reset to initial state after animation completes
        setTimeout(() => {
          setIsVisible(false);
          setIsExiting(false);
        }, 300); // Match this to your animation duration
      }
    }, {
      threshold,
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, resetOnExit]);

  return { ref, isVisible, isExiting };
}