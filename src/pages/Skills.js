import React from 'react';
import { Box, Heading, VStack, SimpleGrid, Text, Progress, HStack, useColorModeValue } from '@chakra-ui/react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaFigma, FaFire, FaGithub, FaTools, FaCloud } from 'react-icons/fa';
import { SiExpress, SiMongodb, SiFirebase, SiNextdotjs, SiPostman, SiVercel } from 'react-icons/si';
import { motion } from 'framer-motion';
import Reveal from '../components/Reveal';
import AnimatedBackground from '../components/AnimatedBackground';

const skills = [
  { name: 'HTML5', icon: FaHtml5, level: 95, type: 'Frontend' },
  { name: 'CSS3', icon: FaCss3Alt, level: 90, type: 'Frontend' },
  { name: 'JavaScript', icon: FaJs, level: 90, type: 'Frontend' },
  { name: 'React', icon: FaReact, level: 90, type: 'Frontend' },
  { name: 'Tailwind', icon: FaTools, level: 80, type: 'Frontend' },
  { name: 'Next.js', icon: SiNextdotjs, level: 75, type: 'Frontend' },
  { name: 'Node.js', icon: FaNodeJs, level: 80, type: 'Backend' },
  { name: 'Express.js', icon: SiExpress, level: 75, type: 'Backend' },
  { name: 'MongoDB', icon: SiMongodb, level: 70, type: 'Database' },
  { name: 'Firebase', icon: SiFirebase, level: 70, type: 'Database' },
  { name: 'Git', icon: FaGitAlt, level: 85, type: 'Tools' },
  { name: 'GitHub', icon: FaGithub, level: 85, type: 'Tools' },
  { name: 'Figma', icon: FaFigma, level: 70, type: 'Tools' },
  { name: 'Postman', icon: SiPostman, level: 70, type: 'Tools' },
  { name: 'Vercel', icon: SiVercel, level: 60, type: 'Tools' },
];

const MotionBox = motion(Box);

const Skills = ({ accent }) => {
  const cardBg = useColorModeValue('whiteAlpha.700', 'blackAlpha.400');
  const cardText = useColorModeValue('gray.800', 'white');
  const cardBorder = useColorModeValue('1px solid rgba(200,200,255,0.2)', '1px solid rgba(120,120,255,0.12)');
  return (
    <Reveal>
      <AnimatedBackground />
      <VStack spacing={10} align="center" py={10} px={4}>
        <Heading size="lg" fontFamily="'Fira Mono', 'Menlo', 'monospace'">Skills</Heading>
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8} w="full" maxW="3xl">
          {skills.map((skill, idx) => (
            <Reveal key={skill.name} delay={0.1 * idx}>
              <MotionBox
                bg={cardBg}
                p={6}
                borderRadius="lg"
                boxShadow="md"
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300 }}
                style={{ backdropFilter: 'blur(8px)' }}
                border={cardBorder}
              >
                <HStack spacing={4} align="center">
                  <Box as={skill.icon} w={8} h={8} color="purple.400" />
                  <Text fontWeight="bold" fontSize="lg" flex={1} color={cardText}>{skill.name}</Text>
                  <Text color={cardText}>{skill.level}%</Text>
                </HStack>
                <Progress mt={3} value={skill.level} colorScheme={accent} size="sm" borderRadius="md" />
              </MotionBox>
            </Reveal>
          ))}
        </SimpleGrid>
      </VStack>
    </Reveal>
  );
};

export default Skills; 