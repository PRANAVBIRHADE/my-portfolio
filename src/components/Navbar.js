import React from 'react';
import { Box, Flex, HStack, IconButton, useColorMode, useColorModeValue, Spacer, Link, Progress, Menu, MenuButton, MenuList, MenuItem } from '@chakra-ui/react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { SunIcon, MoonIcon, HamburgerIcon } from '@chakra-ui/icons';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Services', path: '/services' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Testimonials', path: '/testimonials' },
  { name: 'Blog', path: '/blog' },
  { name: 'Snippets', path: '/snippets' },
  { name: 'Contact', path: '/contact' },
];

function ScrollIndicator({ colorScheme, accent }) {
  const [scroll, setScroll] = React.useState(0);
  React.useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScroll((scrolled / height) * 100);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <Progress value={scroll} size="xs" colorScheme={colorScheme} accentColor={accent} position="fixed" top={0} left={0} width="100vw" zIndex={999} />;
}

const MotionLink = motion(Link);
const MotionIconButton = motion(IconButton);

const Navbar = ({ accent }) => {
  const { colorMode, toggleColorMode } = useColorMode();
  const location = useLocation();
  const bg = useColorModeValue('whiteAlpha.900', 'gray.900');
  const color = useColorModeValue('gray.900', 'whiteAlpha.900');

  return (
    <>
      <ScrollIndicator colorScheme={colorMode === 'light' ? 'purple' : 'purple'} accent={accent} />
      <Box as="nav" position="sticky" top="0" zIndex="1000" bg={bg} color={color} boxShadow="sm" px={6} py={3}>
        <Flex align="center">
          <Box fontWeight="bold" fontSize="xl" letterSpacing="wide">
            PRANAV BIRHADE
          </Box>
          <Spacer />
          {/* Desktop Nav */}
          <HStack spacing={4} display={{ base: 'none', md: 'flex' }}>
            {navLinks.map(link => (
              <MotionLink
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.97 }}
                as={RouterLink}
                to={link.path}
                key={link.name}
                fontWeight={location.pathname === link.path ? 'bold' : 'normal'}
                color={location.pathname === link.path ? 'purple.400' : color}
                _hover={{ color: 'purple.300' }}
                aria-label={`Go to ${link.name}`}
              >
                {link.name}
              </MotionLink>
            ))}
          </HStack>
          {/* Mobile Nav */}
          <Box display={{ base: 'block', md: 'none' }}>
            <Menu isLazy>
              <MenuButton
                as={IconButton}
                icon={<HamburgerIcon />}
                variant="outline"
                aria-label="Open navigation menu"
                ml={2}
              />
              <MenuList>
                {navLinks.map(link => (
                  <MenuItem
                    as={RouterLink}
                    to={link.path}
                    key={link.name}
                    fontWeight={location.pathname === link.path ? 'bold' : 'normal'}
                    color={location.pathname === link.path ? 'purple.400' : color}
                    aria-label={`Go to ${link.name}`}
                  >
                    {link.name}
                  </MenuItem>
                ))}
              </MenuList>
            </Menu>
          </Box>
          <MotionIconButton
            ml={4}
            aria-label="Toggle dark mode"
            icon={colorMode === 'light' ? <MoonIcon /> : <SunIcon />}
            onClick={toggleColorMode}
            variant="ghost"
            whileHover={{ scale: 1.2, rotate: 8 }}
            whileTap={{ scale: 0.95 }}
          />
        </Flex>
      </Box>
    </>
  );
};

export default Navbar; 