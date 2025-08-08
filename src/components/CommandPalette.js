import React, { useState } from 'react';
import { Input, Box, VStack, useDisclosure, useColorModeValue, Modal, ModalOverlay, ModalContent, ModalBody } from '@chakra-ui/react';
import { useHotkeys } from 'react-hotkeys-hook';
import { useNavigate } from 'react-router-dom';

const commands = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Projects', path: '/projects' },
  { label: 'Services', path: '/services' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Blog', path: '/blog' },
  { label: 'Snippets', path: '/snippets' },
  { label: 'Contact', path: '/contact' },
];

const CommandPalette = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const bg = useColorModeValue('white', 'gray.800');

  useHotkeys('ctrl+k', (e) => {
    e.preventDefault();
    onOpen();
  });

  const filtered = commands.filter(cmd => cmd.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent bg={bg} maxW="sm">
        <ModalBody>
          <Input
            autoFocus
            placeholder="Type a command or section..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            mb={2}
          />
          <VStack align="stretch" spacing={1}>
            {filtered.map(cmd => (
              <Box
                key={cmd.path}
                px={3}
                py={2}
                borderRadius="md"
                _hover={{ bg: 'purple.100', cursor: 'pointer' }}
                onClick={() => { navigate(cmd.path); onClose(); }}
              >
                {cmd.label}
              </Box>
            ))}
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default CommandPalette; 