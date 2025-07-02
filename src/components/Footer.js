import React from 'react';
import { Box, Text, HStack, IconButton, Link, useColorModeValue } from '@chakra-ui/react';
import { FaLinkedin, FaGithub, FaTwitter, FaArrowUp } from 'react-icons/fa';
import { motion } from 'framer-motion';

const MotionIconButton = motion(IconButton);

const Footer = ({ accent }) => {
  const bg = useColorModeValue('whiteAlpha.900', 'gray.900');
  const color = useColorModeValue('gray.700', 'gray.200');

  return (
    <Box as="footer" bg={bg} color={color} py={6} px={4} mt={12} boxShadow="sm" textAlign="center" position="relative">
      <HStack justify="center" spacing={4} mb={2}>
        <Link href="https://linkedin.com/in/pranavbirhade" isExternal>
          <MotionIconButton
            whileHover={{ scale: 1.2, rotate: 8 }}
            whileTap={{ scale: 0.95 }}
            icon={<FaLinkedin />} aria-label="LinkedIn" variant="ghost" colorScheme={accent}
          />
        </Link>
        <Link href="https://github.com/pranavbirhade" isExternal>
          <MotionIconButton
            whileHover={{ scale: 1.2, rotate: 8 }}
            whileTap={{ scale: 0.95 }}
            icon={<FaGithub />} aria-label="GitHub" variant="ghost" colorScheme={accent}
          />
        </Link>
        <Link href="https://twitter.com/pranavbirhade" isExternal>
          <MotionIconButton
            whileHover={{ scale: 1.2, rotate: 8 }}
            whileTap={{ scale: 0.95 }}
            icon={<FaTwitter />} aria-label="Twitter" variant="ghost" colorScheme={accent}
          />
        </Link>
      </HStack>
      <Text fontSize="sm" mb={2}>
        &copy; {new Date().getFullYear()} PRANAV BIRHADE. All rights reserved.
      </Text>
      <MotionIconButton
        icon={<FaArrowUp />}
        aria-label="Back to top"
        colorScheme={accent}
        variant="solid"
        size="md"
        position="absolute"
        right={4}
        bottom={4}
        whileHover={{ scale: 1.2, rotate: 12 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />
    </Box>
  );
};

export default Footer; 