import React from 'react';
import {
  Box,
  VStack,
  Text
} from '@chakra-ui/react';

function SettingsPage() {
  const bgColor = 'white';
  const borderColor = 'gray.200';

  return (
    <Box p={4} maxWidth="800px" mx="auto">
      <Box
        bg={bgColor}
        borderRadius="lg"
        p={6}
        border="1px solid"
        borderColor={borderColor}
      >
        <VStack align="stretch" gap={6}>
          <Text fontSize="2xl" fontWeight="bold">Settings</Text>
          <Text color="gray.500">Settings page will be implemented later.</Text>
        </VStack>
      </Box>
    </Box>
  );
}

export default SettingsPage;