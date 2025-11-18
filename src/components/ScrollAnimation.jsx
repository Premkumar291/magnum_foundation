import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ScrollAnimation = ({ 
  children, 
  delay = 0, 
  className = '', 
  yOffset = 20,
  duration = 0.4,
  threshold = 0.1,
  resetOnExit = true
}) => {
  const { ref, isVisible, isExiting } = useScrollAnimation(threshold, resetOnExit);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset }}
      animate={
        isExiting 
          ? { 
              opacity: 0, 
              y: -yOffset,
              transition: {
                duration: duration * 0.6,
                delay: delay * 0.4,
                ease: "easeIn"
              }
            }
          : isVisible 
            ? { 
                opacity: 1, 
                y: 0,
                transition: {
                  duration: duration,
                  delay: delay,
                  ease: "easeOut"
                }
              } 
            : {}
      }
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScrollAnimation;