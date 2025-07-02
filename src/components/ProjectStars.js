import React, { useEffect, useState } from 'react';
import { HStack, Icon, Text, Spinner } from '@chakra-ui/react';
import { FaStar } from 'react-icons/fa';
import axios from 'axios';

const ProjectStars = ({ owner, repo }) => {
  const [stars, setStars] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://api.github.com/repos/${owner}/${repo}`)
      .then(res => setStars(res.data.stargazers_count))
      .catch(() => setStars(null))
      .finally(() => setLoading(false));
  }, [owner, repo]);

  if (loading) return <Spinner size="xs" color="yellow.400" />;
  if (stars === null) return null;

  return (
    <HStack spacing={1} ml={2} as="span">
      <Icon as={FaStar} color="yellow.400" w={4} h={4} />
      <Text fontSize="sm" color="yellow.400">{stars}</Text>
    </HStack>
  );
};

export default ProjectStars; 