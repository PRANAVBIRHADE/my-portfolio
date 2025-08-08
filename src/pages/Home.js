import React from 'react';
import { Box, Heading, Text, Button, VStack, HStack, useColorModeValue, Icon, chakra, Avatar, SimpleGrid } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { FaArrowDown, FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import { Typewriter } from 'react-simple-typewriter';
import { Link as RouterLink } from 'react-router-dom';
import AnimatedBackground from '../components/AnimatedBackground';
import GitHubStats from '../components/GitHubStats';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaNpm, FaDatabase } from 'react-icons/fa';

const MotionBox = motion(Box);
const MotionHeading = motion(Heading);
const MotionText = motion(Text);
const MotionButton = motion(Button);

const roles = [
  'Web Developer',
  2000,
  'Frontend Engineer',
  2000,
  'React Specialist',
  2000,
  'UI/UX Enthusiast',
  2000,
  'Open Source Contributor',
  2000,
];

const socialLinks = [
  { icon: FaGithub, url: 'https://github.com/pranavbirhade', label: 'GitHub' },
  { icon: FaLinkedin, url: 'https://linkedin.com/in/pranavbirhade', label: 'LinkedIn' },
  { icon: FaEnvelope, url: 'mailto:pranavbirhade358@gmail.com', label: 'Email' },
];

const techStack = [
  { icon: FaReact, label: 'React' },
  { icon: FaNodeJs, label: 'Node.js' },
  { icon: FaHtml5, label: 'HTML5' },
  { icon: FaCss3Alt, label: 'CSS3' },
  { icon: FaJs, label: 'JavaScript' },
  { icon: FaGitAlt, label: 'Git' },
  { icon: FaNpm, label: 'NPM' },
  { icon: FaDatabase, label: 'MongoDB' },
];

const Home = ({ accent }) => {
  const bgGradient = useColorModeValue(
    'linear(to-b, white, gray.100)',
    'linear(to-b, gray.900, gray.800)'
  );
  const textColor = useColorModeValue('gray.800', 'white');
  const cardBg = useColorModeValue('whiteAlpha.700', 'blackAlpha.400');
  const cardText = useColorModeValue('gray.800', 'white');

  return (
    <Box
      as="section"
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bgGradient={bgGradient}
      position="relative"
      px={{ base: 4, md: 8 }}
    >
      <AnimatedBackground />
      <VStack spacing={8} align="center" w="full" zIndex={2}>
        <MotionHeading
          size="2xl"
          color={accent}
          fontWeight="extrabold"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          textAlign="center"
        >
          Hi, I'm PRANAV BIRHADE
        </MotionHeading>
        <MotionText
          fontSize={{ base: 'xl', md: '2xl' }}
          color={textColor}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          textAlign="center"
        >
          <chakra.span color={accent} fontWeight="bold">
            <Typewriter
              words={['Web Developer', 'Frontend Engineer', 'React Specialist', 'UI/UX Enthusiast', 'Open Source Contributor']}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </chakra.span>
        </MotionText>
        <MotionText
          maxW="2xl"
          color={cardText}
          fontSize={{ base: 'md', md: 'lg' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          textAlign="center"
        >
          Passionate about building modern, performant, and beautiful web applications. I love working with React, Chakra UI, and the latest web technologies to create seamless user experiences. Let's build something amazing together!
        </MotionText>
        <HStack spacing={4}>
          {socialLinks.map(({ icon, url, label }) => (
            <MotionButton
              as="a"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              leftIcon={<Icon as={icon} boxSize={5} />}
              colorScheme={accent}
              variant="outline"
              size="lg"
              key={label}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {label}
            </MotionButton>
          ))}
        </HStack>
        <HStack spacing={4} wrap="wrap" justify="center">
          <MotionButton
            as={RouterLink}
            to="/projects"
            colorScheme={accent}
            size="lg"
            px={8}
            py={6}
            fontWeight="bold"
            fontSize="xl"
            borderRadius="full"
            boxShadow="lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            View My Work
          </MotionButton>
          <MotionButton
            as={RouterLink}
            to="/pricing"
            colorScheme="green"
            size="lg"
            px={8}
            py={6}
            fontWeight="bold"
            fontSize="xl"
            borderRadius="full"
            boxShadow="lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Get Quote
          </MotionButton>
          <MotionButton
            as="a"
            href="/resume.pdf"
            download
            leftIcon={<FaDownload />}
            colorScheme={accent}
            size="lg"
            px={8}
            py={6}
            fontWeight="bold"
            fontSize="xl"
            borderRadius="full"
            boxShadow="lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Download Resume
          </MotionButton>
        </HStack>
        <GitHubStats />
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} w="full" maxW="3xl">
          <VStack bg={cardBg} p={6} borderRadius="lg" boxShadow="md" spacing={2} style={{ backdropFilter: 'blur(8px)' }}>
            <Heading size="lg" color={accent}>3+</Heading>
            <Text fontWeight="bold" color={cardText}>Years Experience</Text>
          </VStack>
          <VStack bg={cardBg} p={6} borderRadius="lg" boxShadow="md" spacing={2} style={{ backdropFilter: 'blur(8px)' }}>
            <Heading size="lg" color={accent}>15+</Heading>
            <Text fontWeight="bold" color={cardText}>Projects Delivered</Text>
          </VStack>
          <VStack bg={cardBg} p={6} borderRadius="lg" boxShadow="md" spacing={2} style={{ backdropFilter: 'blur(8px)' }}>
            <Heading size="lg" color={accent}>8+</Heading>
            <Text fontWeight="bold" color={cardText}>Tech Stack</Text>
          </VStack>
        </SimpleGrid>
        <Box w="full" overflow="hidden" py={2}>
          <motion.div animate={{ x: [0, -200, 0] }} transition={{ repeat: Infinity, duration: 12, ease: 'linear' }} style={{ display: 'flex', gap: '2rem', width: 'max-content' }}>
            {techStack.map((tech, idx) => (
              <VStack key={idx} spacing={1} minW="80px">
                <Icon as={tech.icon} boxSize={10} color={accent} />
                <Text fontSize="sm">{tech.label}</Text>
              </VStack>
            ))}
          </motion.div>
        </Box>
      </VStack>
      {/* Glassmorphism overlay */}
      <Box
        position="absolute"
        top={0}
        left={0}
        w="full"
        h="full"
        bg={cardBg}
        style={{ backdropFilter: 'blur(8px)' }}
        zIndex={1}
        pointerEvents="none"
      />
    </Box>
  );
};

export default Home; 