import React from 'react';
import { Box, Heading, VStack, useColorModeValue } from '@chakra-ui/react';
import { Sandpack } from '@codesandbox/sandpack-react';
import Reveal from '../components/Reveal';
import AnimatedBackground from '../components/AnimatedBackground';

const codeExample = `export default function HelloWorld() {\n  return <h2 style={{ color: '#7f5fff', fontFamily: 'Fira Mono, monospace' }}>Hello, world! 👋</h2>;\n}`;

const CodeSnippets = () => (
  <Box as="section" minH="100vh" position="relative" px={{ base: 4, md: 8 }}>
    <AnimatedBackground />
    <Reveal>
      <VStack spacing={10} align="center" py={10}>
        <Heading size="lg">Interactive Code Playground</Heading>
        <Box w="full" maxW="4xl" borderRadius="lg" boxShadow="lg" overflow="hidden" bg={useColorModeValue('whiteAlpha.900', 'gray.900')}>
          <Sandpack
            template="react"
            files={{
              "/App.js": codeExample
            }}
            options={{
              showNavigator: false,
              showTabs: true,
              showLineNumbers: true,
              wrapContent: true,
              editorHeight: 300,
              editorWidthPercentage: 60,
              showConsole: false
            }}
            theme={useColorModeValue('light', 'dark')}
          />
        </Box>
      </VStack>
    </Reveal>
  </Box>
);

export default CodeSnippets; 