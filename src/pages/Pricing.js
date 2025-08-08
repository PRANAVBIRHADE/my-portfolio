import React, { useState } from 'react';
import { Box, Heading, VStack, SimpleGrid, Text, Button, Icon, HStack, Badge, useColorModeValue, useDisclosure, Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton, ModalBody, ModalFooter, List, ListItem, ListIcon } from '@chakra-ui/react';
import { FaCheck, FaStar, FaRocket, FaCrown, FaExternalLinkAlt, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Reveal from '../components/Reveal';
import AnimatedBackground from '../components/AnimatedBackground';

const packages = [
  {
    name: 'Basic Website',
    price: '₹15,000',
    originalPrice: '₹20,000',
    duration: '7-10 days',
    icon: FaRocket,
    color: 'blue',
    popular: false,
    features: [
      'Responsive Design (Mobile & Desktop)',
      'Up to 5 Pages',
      'Contact Form',
      'Basic SEO Optimization',
      'Social Media Integration',
      'Google Analytics Setup',
      '1 Month Free Support',
      'Basic Animations',
      'Loading Speed Optimization',
      'Cross-browser Compatibility'
    ],
    description: 'Perfect for small businesses, portfolios, or personal websites. Clean, professional design with essential features.'
  },
  {
    name: 'Premium Website',
    price: '₹38,000',
    originalPrice: '₹45,000',
    duration: '15-20 days',
    icon: FaStar,
    color: 'purple',
    popular: true,
    features: [
      'Everything in Basic Package',
      'Up to 10 Pages',
      'Advanced Animations & Interactions',
      'Custom Illustrations/Icons',
      'Advanced SEO Optimization',
      'Blog/News Section',
      'Admin Dashboard',
      'Database Integration',
      'Payment Gateway Setup',
      '3 Months Free Support',
      'Performance Optimization',
      'Security Implementation',
      'Backup & Maintenance',
      'Social Media Marketing Setup'
    ],
    description: 'Professional websites with advanced features, perfect for growing businesses and e-commerce needs.'
  },
  {
    name: 'Premium + Domain',
    price: '₹40,000',
    originalPrice: '₹48,000',
    duration: '15-20 days',
    icon: FaCrown,
    color: 'orange',
    popular: false,
    features: [
      'Everything in Premium Package',
      'Custom Domain Name (1 Year)',
      'SSL Certificate',
      'Professional Email Setup',
      'Domain Privacy Protection',
      'DNS Management',
      'Website Backup System',
      '6 Months Free Support',
      'Priority Support',
      'Monthly Analytics Report',
      'Performance Monitoring',
      'Security Updates'
    ],
    description: 'Complete web solution including domain and hosting. Everything you need to establish your online presence.'
  }
];

const MotionBox = motion(Box);

const Pricing = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cardBg = useColorModeValue('whiteAlpha.700', 'blackAlpha.400');
  const cardText = useColorModeValue('gray.800', 'white');
  const cardBorder = useColorModeValue('1px solid rgba(200,200,255,0.2)', '1px solid rgba(120,120,255,0.12)');

  const handleContact = (pkg) => {
    setSelectedPackage(pkg);
    onOpen();
  };

  const contactMethods = [
    {
      name: 'WhatsApp',
      icon: FaWhatsapp,
      color: 'green',
      action: () => window.open('https://wa.me/917038763252?text=Hi! I\'m interested in your website development services.', '_blank')
    },
    {
      name: 'Email',
      icon: FaEnvelope,
      color: 'blue',
      action: () => window.open('mailto:pranavbirhade358@gmail.com?subject=Website Development Inquiry', '_blank')
    }
  ];

  return (
    <Box as="section" minH="100vh" position="relative" px={{ base: 4, md: 8 }}>
      <AnimatedBackground />
      <VStack spacing={10} align="center" py={10} px={4}>
        <Reveal>
          <VStack spacing={4} textAlign="center">
            <Heading size="lg" fontFamily="'Fira Mono', 'Menlo', 'monospace'">
              Website Development Packages
            </Heading>
            <Text fontSize="lg" color="gray.400" maxW="2xl">
              Choose the perfect package for your business. All packages include responsive design, 
              SEO optimization, and ongoing support to ensure your website performs at its best.
            </Text>
          </VStack>
        </Reveal>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} w="full" maxW="6xl">
          {packages.map((pkg, idx) => (
            <Reveal key={pkg.name} delay={0.1 * idx}>
              <MotionBox
                whileHover={{ y: -10, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                bg={cardBg}
                border={cardBorder}
                borderRadius="xl"
                p={8}
                position="relative"
                boxShadow="xl"
                backdropFilter="blur(10px)"
              >
                {pkg.popular && (
                  <Badge
                    position="absolute"
                    top={-3}
                    right={6}
                    colorScheme="purple"
                    variant="solid"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="sm"
                  >
                    Most Popular
                  </Badge>
                )}

                <VStack spacing={6} align="center">
                  <Icon as={pkg.icon} w={12} h={12} color={`${pkg.color}.400`} />
                  
                  <VStack spacing={2}>
                    <Heading size="md" color={cardText}>{pkg.name}</Heading>
                    <Text fontSize="sm" color="gray.400">Delivery: {pkg.duration}</Text>
                  </VStack>

                  <VStack spacing={1}>
                    <HStack>
                      <Text fontSize="3xl" fontWeight="bold" color={cardText}>
                        {pkg.price}
                      </Text>
                      <Text fontSize="lg" textDecoration="line-through" color="gray.400">
                        {pkg.originalPrice}
                      </Text>
                    </HStack>
                    <Text fontSize="sm" color="green.400" fontWeight="semibold">
                      Save ₹{parseInt(pkg.originalPrice.replace('₹', '').replace(',', '')) - parseInt(pkg.price.replace('₹', '').replace(',', ''))}!
                    </Text>
                  </VStack>

                  <Text fontSize="sm" color="gray.400" textAlign="center">
                    {pkg.description}
                  </Text>

                  <List spacing={2} w="full">
                    {pkg.features.map((feature, index) => (
                      <ListItem key={index} fontSize="sm" color={cardText}>
                        <ListIcon as={FaCheck} color="green.400" />
                        {feature}
                      </ListItem>
                    ))}
                  </List>

                  <Button
                    colorScheme={pkg.color}
                    size="lg"
                    w="full"
                    onClick={() => handleContact(pkg)}
                    rightIcon={<FaExternalLinkAlt />}
                  >
                    Get Started
                  </Button>
                </VStack>
              </MotionBox>
            </Reveal>
          ))}
        </SimpleGrid>

        <Reveal>
          <VStack spacing={6} textAlign="center" maxW="2xl">
            <Heading size="md" color={cardText}>
              Why Choose My Services?
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} w="full">
              <VStack spacing={3} align="start">
                <HStack>
                  <Icon as={FaCheck} color="green.400" />
                  <Text fontSize="sm" color={cardText}>Modern, Responsive Design</Text>
                </HStack>
                <HStack>
                  <Icon as={FaCheck} color="green.400" />
                  <Text fontSize="sm" color={cardText}>SEO Optimized</Text>
                </HStack>
                <HStack>
                  <Icon as={FaCheck} color="green.400" />
                  <Text fontSize="sm" color={cardText}>Fast Loading Speed</Text>
                </HStack>
                <HStack>
                  <Icon as={FaCheck} color="green.400" />
                  <Text fontSize="sm" color={cardText}>Mobile-First Approach</Text>
                </HStack>
              </VStack>
              <VStack spacing={3} align="start">
                <HStack>
                  <Icon as={FaCheck} color="green.400" />
                  <Text fontSize="sm" color={cardText}>Ongoing Support</Text>
                </HStack>
                <HStack>
                  <Icon as={FaCheck} color="green.400" />
                  <Text fontSize="sm" color={cardText}>Security Best Practices</Text>
                </HStack>
                <HStack>
                  <Icon as={FaCheck} color="green.400" />
                  <Text fontSize="sm" color={cardText}>Regular Updates</Text>
                </HStack>
                <HStack>
                  <Icon as={FaCheck} color="green.400" />
                  <Text fontSize="sm" color={cardText}>Performance Monitoring</Text>
                </HStack>
              </VStack>
            </SimpleGrid>
          </VStack>
        </Reveal>
      </VStack>

      {/* Contact Modal */}
      <Modal isOpen={isOpen} onClose={onClose} isCentered size="lg">
        <ModalOverlay />
        <ModalContent bg={cardBg} border={cardBorder}>
          <ModalHeader color={cardText}>
            Get Started with {selectedPackage?.name}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={6}>
              <Box textAlign="center">
                <Text fontSize="lg" fontWeight="bold" color={cardText} mb={2}>
                  {selectedPackage?.name} - {selectedPackage?.price}
                </Text>
                <Text fontSize="sm" color="gray.400">
                  Delivery: {selectedPackage?.duration}
                </Text>
              </Box>
              
              <Text color={cardText}>
                Ready to start your project? Choose your preferred contact method below:
              </Text>

              <SimpleGrid columns={2} spacing={4} w="full">
                {contactMethods.map((method) => (
                  <Button
                    key={method.name}
                    colorScheme={method.color}
                    leftIcon={<Icon as={method.icon} />}
                    onClick={() => {
                      method.action();
                      onClose();
                    }}
                    size="lg"
                  >
                    Contact via {method.name}
                  </Button>
                ))}
              </SimpleGrid>

              <Text fontSize="sm" color="gray.400" textAlign="center">
                I'll get back to you within 24 hours to discuss your project requirements and timeline.
              </Text>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default Pricing;
