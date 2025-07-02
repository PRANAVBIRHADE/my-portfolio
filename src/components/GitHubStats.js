import React, { useEffect, useState } from 'react';
import { Box, HStack, Text, Icon, Spinner, useColorModeValue } from '@chakra-ui/react';
import { FaGithub, FaStar, FaCodeBranch, FaUser } from 'react-icons/fa';
import axios from 'axios';

const username = 'pranavbirhade';

const GitHubStats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const cardBg = useColorModeValue('rgba(255,255,255,0.15)', 'rgba(36,36,36,0.55)');
  const cardBorder = useColorModeValue('1px solid rgba(200,200,255,0.2)', '1px solid rgba(120,120,255,0.12)');
  const textColor = useColorModeValue('gray.800', 'white');

  useEffect(() => {
    axios.get(`https://api.github.com/users/${username}`)
      .then(res => setStats(res.data))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box bg={cardBg} border={cardBorder} borderRadius="lg" p={4} boxShadow="md" display="inline-block">
      <HStack spacing={4}>
        <Icon as={FaGithub} w={6} h={6} color="purple.400" />
        {loading ? (
          <Spinner size="sm" color="purple.400" />
        ) : stats ? (
          <>
            <Text fontWeight="bold" color={textColor}>{stats.login}</Text>
            <HStack spacing={2}>
              <Icon as={FaUser} />
              <Text color={textColor}>{stats.followers} followers</Text>
            </HStack>
            <HStack spacing={2}>
              <Icon as={FaCodeBranch} />
              <Text color={textColor}>{stats.public_repos} repos</Text>
            </HStack>
          </>
        ) : (
          <Text color="red.400">GitHub stats unavailable</Text>
        )}
      </HStack>
    </Box>
  );
};

export default GitHubStats; 