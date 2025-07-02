import React, { useState } from 'react';
import { Box, Heading, VStack, SimpleGrid, Text, Button, Image, HStack, Tag, Link, useDisclosure, Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton, ModalBody, ModalFooter, useColorModeValue, Wrap, WrapItem } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import Reveal from '../components/Reveal';
import ProjectStars from '../components/ProjectStars';
import AnimatedBackground from '../components/AnimatedBackground';

const projects = [
  {
    name: 'Portfolio Website',
    repo: { owner: 'pranavbirhade', name: 'portfolio' },
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    tech: ['React', 'Chakra UI', 'Framer Motion'],
    desc: 'A modern, animated portfolio website to showcase my work and skills.',
    github: 'https://github.com/pranavbirhade/portfolio',
    demo: 'https://pranavbirhade.dev',
    details: 'This project features a fully responsive design, dark mode, and smooth animations using Framer Motion.'
  },
  {
    name: 'E-commerce Platform',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    tech: ['React', 'Node.js', 'MongoDB'],
    desc: 'A full-stack e-commerce platform with authentication and payment integration.',
    github: 'https://github.com/pranavbirhade/ecommerce',
    demo: '#',
    details: 'Built with MERN stack, this app supports user accounts, product management, and secure payments.'
  },
  {
    name: 'Blog Platform',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80',
    tech: ['Next.js', 'Firebase'],
    desc: 'A minimal blog platform for sharing articles and tutorials.',
    github: 'https://github.com/pranavbirhade/blog',
    demo: '#',
    details: 'Supports markdown, comments, and real-time updates with Firebase.'
  },
  {
    name: 'UI Kit',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    tech: ['React', 'Chakra UI'],
    desc: 'A reusable UI component library for fast prototyping.',
    github: 'https://github.com/pranavbirhade/uikit',
    demo: '#',
    details: 'Includes buttons, cards, modals, and more, all customizable and accessible.'
  },
  {
    name: 'Case Study: Dev Dashboard',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    tech: ['React', 'Chakra UI', 'Framer Motion', 'Node.js'],
    desc: 'A real-world developer dashboard for managing projects, tasks, and analytics.',
    github: 'https://github.com/pranavbirhade/dev-dashboard',
    demo: '#',
    details: 'This case study covers the design and development of a full-featured developer dashboard.\n\n**Challenges:**\n- Real-time data updates\n- Complex UI state management\n- Responsive design for all devices\n\n**Solutions:**\n- Used React Context and hooks for state\n- Chakra UI for rapid, accessible UI\n- Framer Motion for smooth transitions\n\n**Results:**\n- 30% faster workflow for users\n- 100% Lighthouse accessibility score\n- Deployed to Vercel with CI/CD'
  },
];

const allTech = [
  'All',
  ...Array.from(new Set(projects.flatMap(p => p.tech)))
];

const MotionBox = motion(Box);

const Projects = ({ accent }) => {
  const [selected, setSelected] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [filter, setFilter] = useState('All');
  const cardBg = useColorModeValue('whiteAlpha.700', 'blackAlpha.400');
  const cardText = useColorModeValue('gray.800', 'white');
  const cardBorder = useColorModeValue('1px solid rgba(200,200,255,0.2)', '1px solid rgba(120,120,255,0.12)');

  const handleOpen = (project) => {
    setSelected(project);
    onOpen();
  };

  return (
    <Reveal>
      <AnimatedBackground />
      <VStack spacing={10} align="center" py={10} px={4}>
        <Heading size="lg" fontFamily="'Fira Mono', 'Menlo', 'monospace'">Projects</Heading>
        <Wrap spacing={4} mb={4} justify="center">
          {allTech.map(tech => (
            <WrapItem key={tech}>
              <Button
                size="sm"
                colorScheme={filter === tech ? 'purple' : 'gray'}
                variant={filter === tech ? 'solid' : 'outline'}
                onClick={() => setFilter(tech)}
              >
                {tech}
              </Button>
            </WrapItem>
          ))}
        </Wrap>
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8} w="full" maxW="4xl">
          {projects.filter(p => filter === 'All' || p.tech.includes(filter)).map((project, idx) => (
            <Reveal key={project.name} delay={0.1 * idx}>
              <MotionBox
                bg={cardBg}
                p={6}
                borderRadius="lg"
                boxShadow="md"
                whileHover={{ scale: 1.04, boxShadow: '0 0 0 4px #9f7aea' }}
                whileTap={{ scale: 0.98 }}
                style={{ backdropFilter: 'blur(8px)' }}
                border={cardBorder}
              >
                <Image src={project.image} alt={project.name} borderRadius="md" mb={4} w="full" h="180px" objectFit="cover" loading="lazy" />
                <HStack spacing={2} mb={2}>
                  <Heading size="md" color={cardText}>{project.name}</Heading>
                  {project.repo && <ProjectStars owner={project.repo.owner} repo={project.repo.name} />}
                </HStack>
                <HStack spacing={2} mb={2}>
                  {project.tech.map(t => <Tag key={t} colorScheme={accent}>{t}</Tag>)}
                </HStack>
                <Text mb={4} color={cardText}>{project.desc}</Text>
                <HStack spacing={4}>
                  <Button as={Link} href={project.github} leftIcon={<FaGithub />} isExternal size="sm" colorScheme={accent}>GitHub</Button>
                  <Button as={Link} href={project.demo} leftIcon={<FaExternalLinkAlt />} isExternal size="sm" colorScheme={accent}>Live Demo</Button>
                  <Button size="sm" variant="outline" onClick={() => handleOpen(project)}>More Info</Button>
                </HStack>
              </MotionBox>
            </Reveal>
          ))}
        </SimpleGrid>
        <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>{selected?.name}</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <Image src={selected?.image} alt={selected?.name} borderRadius="md" mb={4} w="full" h="180px" objectFit="cover" loading="lazy" />
              <Text mb={2}>{selected?.details}</Text>
              <HStack spacing={2} mb={2}>
                {selected?.tech?.map(t => <Tag key={t} colorScheme={accent}>{t}</Tag>)}
              </HStack>
              <HStack spacing={4}>
                <Button as={Link} href={selected?.github} leftIcon={<FaGithub />} isExternal size="sm" colorScheme={accent}>GitHub</Button>
                <Button as={Link} href={selected?.demo} leftIcon={<FaExternalLinkAlt />} isExternal size="sm" colorScheme={accent}>Live Demo</Button>
              </HStack>
            </ModalBody>
            <ModalFooter>
              <Button onClick={onClose}>Close</Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </VStack>
    </Reveal>
  );
};

export default Projects; 