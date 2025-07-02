import React, { useEffect, useRef, useState } from 'react';
import { useColorModeValue } from '@chakra-ui/react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const AnimatedCursor = ({ accent = 'purple' }) => {
  const cursorRef = useRef(null);
  const [clicked, setClicked] = useState(false);
  const color = useColorModeValue(`${accent}.400`, `${accent}.300`);
  const boxShadowColor = accent === 'purple' ? '#9f7aea' : color;

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX - 16);
      mouseY.set(e.clientY - 16);
    };
    const handleClick = () => {
      setClicked(true);
      setTimeout(() => setClicked(false), 200);
    };
    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleClick);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleClick);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={cursorRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 32,
        height: 32,
        borderRadius: '50%',
        background: color,
        pointerEvents: 'none',
        zIndex: 2000,
        x: springX,
        y: springY,
        boxShadow: `0 0 16px 4px ${boxShadowColor}`,
        opacity: 0.7,
        scale: clicked ? 1.5 : 1,
        transition: 'background 0.2s',
        mixBlendMode: 'exclusion',
      }}
    />
  );
};

export default AnimatedCursor; 