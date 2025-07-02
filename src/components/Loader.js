import React, { useEffect, useState } from 'react';
import { Box, Text, VStack, useBreakpointValue } from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';

const MotionBox = motion(Box);
const MotionText = motion(Text);

// More dynamic floating shapes
const floatingShapes = [
  { top: '10%', left: '15%', size: 18, color: '#7f5fff', delay: 0 },
  { top: '70%', left: '80%', size: 14, color: '#00c6ff', delay: 0.2 },
  { top: '30%', left: '75%', size: 10, color: '#7f5fff', delay: 0.4 },
  { top: '60%', left: '20%', size: 12, color: '#00c6ff', delay: 0.6 },
  { top: '50%', left: '50%', size: 22, color: '#7f5fff', delay: 0.8 },
  { top: '20%', left: '60%', size: 16, color: '#00c6ff', delay: 1.0 },
];

const Loader = () => {
  const [done, setDone] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showSub, setShowSub] = useState(false);
  const [typedText, setTypedText] = useState('');
  const fullText = 'Loading your portfolio…';
  const initialsSize = useBreakpointValue({ base: '4xl', md: '6xl' });

  // Typewriter effect for main text
  useEffect(() => {
    let idx = 0;
    let typeTimer;
    if (showText && typedText.length < fullText.length) {
      typeTimer = setTimeout(() => {
        setTypedText(fullText.slice(0, idx + 1));
        idx++;
      }, 55);
    }
    return () => clearTimeout(typeTimer);
    // eslint-disable-next-line
  }, [showText, typedText]);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 3200);
    const textTimer = setTimeout(() => setShowText(true), 700);
    const subTimer = setTimeout(() => setShowSub(true), 1800);
    return () => {
      clearTimeout(timer);
      clearTimeout(textTimer);
      clearTimeout(subTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <MotionBox
          key="pro-loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7 } }}
          position="fixed"
          top={0}
          left={0}
          w="100vw"
          h="100vh"
          zIndex={9999}
          overflow="hidden"
          // Animated background gradient
          as={motion.div}
          style={{
            background: 'linear-gradient(120deg, #f8fafc 0%, #e0e6f0 50%, #dbeafe 100%)',
            backgroundSize: '200% 200%',
          }}
          animate={{
            backgroundPosition: [
              '0% 50%',
              '100% 50%',
              '0% 50%'
            ]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'linear',
          }}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          {/* Floating accent shapes */}
          {floatingShapes.map((shape, idx) => (
            <MotionBox
              key={idx}
              position="absolute"
              top={shape.top}
              left={shape.left}
              width={shape.size}
              height={shape.size}
              borderRadius="full"
              bg={shape.color}
              opacity={0.18}
              zIndex={1}
              animate={{
                y: [0, -18, 0, 18, 0],
                x: [0, 18, 0, -18, 0],
                scale: [1, 1.2, 1, 0.8, 1],
                opacity: [0.18, 0.32, 0.18, 0.32, 0.18],
              }}
              transition={{
                repeat: Infinity,
                duration: 3.2 + idx * 0.3,
                delay: shape.delay,
                ease: 'easeInOut',
              }}
            />
          ))}
          <VStack spacing={6} align="center" zIndex={2}>
            {/* Animated loading text (typewriter) */}
            <MotionText
              fontSize={{ base: 'lg', md: '2xl' }}
              color="#7f5fff"
              fontWeight="semibold"
              fontFamily="'Fira Mono', 'Menlo', 'Consolas', monospace"
              letterSpacing="wide"
              overflow="hidden"
              whiteSpace="nowrap"
              initial={{ opacity: 0, y: 10 }}
              animate={showText ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{ minHeight: 36 }}
            >
              {typedText}
              <Box as="span" display="inline-block" w="2px" h="1.2em" bg="#7f5fff" ml={1} animation={showText && typedText.length < fullText.length ? 'blinker 1s steps(2, start) infinite' : 'none'} />
            </MotionText>
            {/* Subtext fade/slide in */}
            <MotionText
              fontSize={{ base: 'md', md: 'lg' }}
              color="#00c6ff"
              fontWeight="normal"
              fontFamily="'Fira Mono', 'Menlo', 'Consolas', monospace"
              letterSpacing="wide"
              initial={{ opacity: 0, y: 10 }}
              animate={showSub ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Crafting your experience…
            </MotionText>
            {/* Custom spinner with color shift and pulse */}
            <MotionBox
              mt={2}
              animate={{ rotate: 360, scale: [1, 1.15, 1], boxShadow: [
                '0 0 0px #7f5fff',
                '0 0 16px #00c6ff99',
                '0 0 0px #7f5fff',
              ] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
            >
              <Box
                borderWidth={4}
                borderStyle="solid"
                borderColor="#7f5fff transparent #00c6ff transparent"
                borderRadius="full"
                width={12}
                height={12}
              />
            </MotionBox>
          </VStack>
          {/* Blinker keyframes */}
          <style>{`
            @keyframes blinker {
              0%, 100% { opacity: 1; }
              50% { opacity: 0; }
            }
          `}</style>
        </MotionBox>
      )}
    </AnimatePresence>
  );
};

export default Loader; 