import React, { useRef, useState } from 'react';
import { Box, Heading, VStack, Text, Input, Textarea, Button, HStack, Icon, Link, useColorModeValue, useToast } from '@chakra-ui/react';
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import AnimatedBackground from '../components/AnimatedBackground';
// import emailjs from '@emailjs/browser'; // Uncomment and configure for real email sending

const Contact = () => {
  // const form = useRef();
  // const toast = useToast();
  // const [loading, setLoading] = useState(false);
  const cardBg = useColorModeValue('white', 'gray.800');
  const inputBg = useColorModeValue('gray.50', 'gray.700');

  // const sendEmail = (e) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_USER_ID')
  //     .then(() => {
  //       toast({ title: 'Message sent!', status: 'success', duration: 3000 });
  //       setLoading(false);
  //     }, () => {
  //       toast({ title: 'Something went wrong.', status: 'error', duration: 3000 });
  //       setLoading(false);
  //     });
  // };

  return (
    <Box as="section" minH="100vh" position="relative" px={{ base: 4, md: 8 }}>
      <AnimatedBackground />
      <VStack spacing={10} align="center" py={10} px={4}>
        <Heading size="lg">Contact Me</Heading>
        <Box bg={cardBg} p={8} borderRadius="lg" boxShadow="md" w="full" maxW="lg">
          <form /*ref={form} onSubmit={sendEmail}*/>
            <VStack spacing={4}>
              <Input name="user_name" placeholder="Your Name" isRequired bg={inputBg} />
              <Input name="user_email" type="email" placeholder="Your Email" isRequired bg={inputBg} />
              <Textarea name="message" placeholder="Your Message" rows={5} isRequired bg={inputBg} />
              <Button colorScheme="purple" type="submit" /*isLoading={loading}*/>Send Message</Button>
            </VStack>
          </form>
          <VStack spacing={2} mt={8}>
            <Text>Email: <Link href="mailto:pranavbirhade358@gmail.com" color="purple.400">pranavbirhade358@gmail.com</Link></Text>
            <Text>Phone: <Link href="tel:+917038763252" color="purple.400">+91 70387 63252</Link></Text>
            <HStack spacing={4} pt={2}>
              <Link href="https://linkedin.com/in/pranavbirhade" isExternal><Icon as={FaLinkedin} w={6} h={6} color="purple.400" /></Link>
              <Link href="https://github.com/pranavbirhade" isExternal><Icon as={FaGithub} w={6} h={6} color="purple.400" /></Link>
              <Link href="https://twitter.com/pranavbirhade" isExternal><Icon as={FaTwitter} w={6} h={6} color="purple.400" /></Link>
            </HStack>
          </VStack>
        </Box>
      </VStack>
    </Box>
  );
};

export default Contact; 