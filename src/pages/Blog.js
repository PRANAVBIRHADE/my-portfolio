import React from 'react';
import { Box, Heading, VStack, Text, Link, useColorModeValue } from '@chakra-ui/react';
import AnimatedBackground from '../components/AnimatedBackground';

const posts = [
  {
    title: 'How to Build a Modern Portfolio with React',
    date: '2024-06-30',
    link: '#',
    summary: 'A step-by-step guide to building a beautiful, animated portfolio using React and Chakra UI.'
  },
  {
    title: '10 UI/UX Tips for Developers',
    date: '2024-06-15',
    link: '#',
    summary: 'Improve your web projects with these essential UI/UX best practices.'
  },
  {
    title: 'Deploying to Vercel: A Quick Guide',
    date: '2024-05-28',
    link: '#',
    summary: 'Learn how to deploy your React apps to Vercel for fast, global hosting.'
  },
  {
    title: 'How to Build a Modern Portfolio with React & Chakra UI',
    date: '2024-06-01',
    summary: 'A step-by-step guide to building a beautiful, animated developer portfolio using React, Chakra UI, and Framer Motion.',
    link: '#',
    content: `In this article, we cover:
- Project setup and folder structure
- Chakra UI theming and dark mode
- Animations with Framer Motion
- Responsive layouts and accessibility
- Deployment tips for Vercel/Netlify

Read on to level up your portfolio!`
  },
];

const Blog = () => {
  const cardBg = useColorModeValue('white', 'gray.800');
  const textColor = useColorModeValue('gray.700', 'gray.300');
  return (
    <Box as="section" minH="100vh" position="relative" px={{ base: 4, md: 8 }}>
      <AnimatedBackground />
      <VStack spacing={10} align="center" py={10} px={4}>
        <Heading size="lg">Blog</Heading>
        <VStack spacing={6} w="full" maxW="2xl">
          {posts.map((post, idx) => (
            <Box key={post.title} bg={cardBg} p={6} borderRadius="lg" boxShadow="md" w="full">
              <Link href={post.link} fontWeight="bold" fontSize="xl" color="purple.400" isExternal>{post.title}</Link>
              <Text fontSize="sm" color="gray.400">{post.date}</Text>
              <Text mt={2} color={textColor}>{post.summary}</Text>
            </Box>
          ))}
        </VStack>
      </VStack>
    </Box>
  );
};

export default Blog; 