import React from 'react';
import { Box, Heading, VStack, Text, Avatar, HStack, useColorModeValue } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import Reveal from '../components/Reveal';
import AnimatedBackground from '../components/AnimatedBackground';

const testimonials = [
  {
    name: 'Jane Doe',
    company: 'Acme Corp',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    feedback: 'Pranav is a fantastic developer! He delivered our project on time and exceeded expectations.'
  },
  {
    name: 'John Smith',
    company: 'Tech Solutions',
    photo: 'https://randomuser.me/api/portraits/men/45.jpg',
    feedback: 'Great communication and top-notch skills. Highly recommended for any web project.'
  },
  {
    name: 'Emily Johnson',
    company: 'Designify',
    photo: 'https://randomuser.me/api/portraits/women/46.jpg',
    feedback: 'Amazing UI/UX improvements and attention to detail. Will work with Pranav again!'
  },
];

const MotionBox = motion(Box);

const Testimonials = ({ accent }) => {
  const cardBg = useColorModeValue('whiteAlpha.700', 'blackAlpha.400');
  const cardText = useColorModeValue('gray.800', 'white');
  return (
    <Reveal>
      <AnimatedBackground />
      <VStack spacing={10} align="center" py={10} px={4}>
        <Heading size="lg">Testimonials</Heading>
        <HStack spacing={8} justify="center" flexWrap="wrap">
          {testimonials.map((t, idx) => (
            <Reveal key={t.name} delay={0.1 * idx}>
              <MotionBox
                bg={cardBg}
                p={8}
                borderRadius="lg"
                boxShadow="md"
                whileHover={{ scale: 1.04, boxShadow: '0 0 0 4px #9f7aea' }}
                whileTap={{ scale: 0.98 }}
                maxW="sm"
                textAlign="center"
              >
                <Avatar src={t.photo} name={t.name} size="xl" mb={4} />
                <Text fontWeight="bold" fontSize="lg" color={cardText}>{t.name}</Text>
                <Text color={`${accent}.400`} fontSize="sm" mb={2}>{t.company}</Text>
                <Text color={cardText}>{t.feedback}</Text>
              </MotionBox>
            </Reveal>
          ))}
        </HStack>
      </VStack>
    </Reveal>
  );
};

export default Testimonials; 