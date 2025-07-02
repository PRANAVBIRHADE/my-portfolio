import React from 'react';
import { HStack, Button, useColorModeValue } from '@chakra-ui/react';

const colors = [
  'purple', 'blue', 'cyan', 'teal', 'pink', 'orange', 'red', 'green'
];

const ThemeColorPicker = ({ onChange }) => {
  const border = useColorModeValue('2px solid #ddd', '2px solid #333');
  return (
    <HStack spacing={2}>
      {colors.map(color => (
        <Button
          key={color}
          size="sm"
          bg={`${color}.400`}
          _hover={{ bg: `${color}.500` }}
          border={border}
          borderRadius="full"
          onClick={() => onChange(color)}
          aria-label={`Set accent color to ${color}`}
        />
      ))}
    </HStack>
  );
};

export default ThemeColorPicker; 