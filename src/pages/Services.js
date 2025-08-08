import React from 'react';
import { Box, Heading, VStack, SimpleGrid, Text, Icon, useColorModeValue, Button } from '@chakra-ui/react';
import { FaLaptopCode, FaServer, FaPaintBrush, FaSearch, FaTools, FaArrowRight } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import Reveal from '../components/Reveal';
import AnimatedBackground from '../components/AnimatedBackground';

const services = [
  { icon: FaPaintBrush, title: 'Website Design', desc: 'Modern, responsive, and beautiful web design.' },
  { icon: FaLaptopCode, title: 'Full-Stack Development', desc: 'Robust, scalable, and maintainable web apps.' },
  { icon: FaServer, title: 'UI/UX Improvements', desc: 'Enhance user experience and interface.' },
  { icon: FaSearch, title: 'SEO Optimization', desc: 'Improve your site ranking and visibility.' },
  { icon: FaTools, title: 'Maintenance & Support', desc: 'Ongoing support and updates for your site.' },
];

const MotionBox = motion(Box);

const Services = ({ accent }) => {
  const cardBg = useColorModeValue('whiteAlpha.700', 'blackAlpha.400');
  const cardText = useColorModeValue('gray.800', 'white');
  return (
    <Reveal>
      <AnimatedBackground />
      <VStack spacing={10} align="center" py={10} px={4}>
        <Heading size="lg">Services</Heading>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} w="full" maxW="4xl">
          {services.map((service, idx) => (
            <Reveal key={service.title} delay={0.1 * idx}>
              <MotionBox
                bg={cardBg}
                p={8}
                borderRadius="lg"
                boxShadow="md"
                whileHover={{ scale: 1.04, boxShadow: '0 0 0 4px #9f7aea' }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300 }}
                textAlign="center"
              >
                <Icon as={service.icon} w={12} h={12} color={`${accent}.400`} mb={4} />
                <Heading size="md" mb={2} color={cardText}>{service.title}</Heading>
                <Text color={cardText}>{service.desc}</Text>
              </MotionBox>
            </Reveal>
          ))}
        </SimpleGrid>
        
        <Reveal>
          <VStack spacing={6} textAlign="center">
            <Text fontSize="lg" color={cardText} maxW="2xl">
              Ready to bring your vision to life? Check out my competitive pricing packages 
              and let's start building something amazing together.
            </Text>
            <Button
              as={RouterLink}
              to="/pricing"
              colorScheme="purple"
              size="lg"
              rightIcon={<FaArrowRight />}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Pricing Packages
            </Button>
          </VStack>
        </Reveal>
      </VStack>
    </Reveal>
  );
};

export default Services; 