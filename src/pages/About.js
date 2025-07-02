import React, { useState } from 'react';
import { Box, Heading, Text, VStack, HStack, Button, Avatar, SimpleGrid, useColorModeValue } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { FaDownload, FaCode, FaProjectDiagram, FaTools } from 'react-icons/fa';
import Reveal from '../components/Reveal';
import GitHubStats from '../components/GitHubStats';
import ThemeColorPicker from '../components/ThemeColorPicker';
import AnimatedBackground from '../components/AnimatedBackground';

const highlights = [
  { icon: FaCode, label: '3+ Years', desc: 'Experience' },
  { icon: FaProjectDiagram, label: '15+', desc: 'Projects Delivered' },
  { icon: FaTools, label: '8+', desc: 'Tech Stack' },
];

const MotionAvatar = motion(Avatar);

const About = ({ setAccent }) => {
  const [accent, setAccentLocal] = useState('purple');
  const cardBg = useColorModeValue('whiteAlpha.700', 'blackAlpha.400');
  const cardText = useColorModeValue('gray.800', 'white');
  const cardBorder = useColorModeValue('1px solid rgba(200,200,255,0.2)', '1px solid rgba(120,120,255,0.12)');
  const textColor = useColorModeValue('gray.700', 'gray.300');
  const highlightColor = useColorModeValue('gray.600', 'gray.400');
  return (
    <Reveal>
      <AnimatedBackground />
      <VStack spacing={10} align="center" py={10} px={4}>
        {/* Video Intro Placeholder */}
        <Box w="full" maxW="2xl" aspectRatio={16/9} bg="gray.800" borderRadius="lg" boxShadow="md" display="flex" alignItems="center" justifyContent="center" mb={6}>
          <Text color="gray.400" fontSize="lg" textAlign="center">
            [Video Intro Placeholder]<br/>
            Add your own video by replacing this Box with a <code>&lt;video&gt;</code> tag or an embedded YouTube/Vimeo iframe.
          </Text>
        </Box>
        <MotionAvatar
          size="2xl"
          name="PRANAV BIRHADE"
          src="/profile.jpg"
          whileHover={{ scale: 1.1, rotate: 6 }}
          boxShadow="lg"
        />
        <Box maxW="2xl" textAlign="center">
          <Heading size="lg" mb={4} fontFamily="'Fira Mono', 'Menlo', 'monospace'">About Me</Heading>
          <Text fontSize="lg" color={cardText}>
            Hi! I'm Pranav, a passionate web developer with a love for building beautiful, performant, and accessible web applications. I specialize in React, modern UI/UX, and full-stack JavaScript development.
          </Text>
        </Box>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} w="full" maxW="3xl">
          {highlights.map((item, idx) => (
            <VStack key={idx} bg={cardBg} p={6} borderRadius="lg" boxShadow="md" spacing={2} style={{ backdropFilter: 'blur(8px)' }} border={cardBorder}>
              <Box as={item.icon} w={8} h={8} color="purple.400" />
              <Text fontWeight="bold" fontSize="xl" color={cardText}>{item.label}</Text>
              <Text color={highlightColor}>{item.desc}</Text>
            </VStack>
          ))}
        </SimpleGrid>
        <HStack spacing={6} pt={4}>
          <Button
            as="a"
            href="/resume.pdf"
            download
            leftIcon={<FaDownload />}
            colorScheme={accent}
            size="lg"
            variant="solid"
          >
            Download Resume
          </Button>
          <GitHubStats />
        </HStack>
        <Box pt={4}>
          <ThemeColorPicker onChange={color => { setAccentLocal(color); setAccent && setAccent(color); }} />
        </Box>
      </VStack>
    </Reveal>
  );
};

export default About; 