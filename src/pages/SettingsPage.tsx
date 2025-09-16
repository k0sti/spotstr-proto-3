import React from 'react';
import {
  Box,
  VStack,
  Text,
  useColorModeValue,
  Divider,
  FormControl,
  FormLabel,
  Switch,
  Select,
  Input,
  Button,
  HStack
} from '@chakra-ui/react';

function SettingsPage() {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  return (
    <Box p={4} maxWidth="800px" mx="auto">
      <Box
        bg={bgColor}
        borderRadius="lg"
        p={6}
        border="1px solid"
        borderColor={borderColor}
      >
        <VStack align="stretch" spacing={6}>
          <Text fontSize="2xl" fontWeight="bold">Settings</Text>
          
          <Box>
            <Text fontSize="lg" fontWeight="semibold" mb={3}>Location Sharing</Text>
            <VStack align="stretch" spacing={3}>
              <FormControl display="flex" alignItems="center">
                <FormLabel htmlFor="auto-share" mb="0" flex="1">
                  Auto-share location
                </FormLabel>
                <Switch id="auto-share" />
              </FormControl>
              
              <FormControl display="flex" alignItems="center">
                <FormLabel htmlFor="share-accuracy" mb="0" flex="1">
                  Share accuracy
                </FormLabel>
                <Select width="200px" defaultValue="10">
                  <option value="5">5 meters</option>
                  <option value="10">10 meters</option>
                  <option value="50">50 meters</option>
                  <option value="100">100 meters</option>
                </Select>
              </FormControl>

              <FormControl display="flex" alignItems="center">
                <FormLabel htmlFor="update-interval" mb="0" flex="1">
                  Update interval
                </FormLabel>
                <Select width="200px" defaultValue="60">
                  <option value="30">30 seconds</option>
                  <option value="60">1 minute</option>
                  <option value="300">5 minutes</option>
                  <option value="900">15 minutes</option>
                </Select>
              </FormControl>
            </VStack>
          </Box>

          <Divider />

          <Box>
            <Text fontSize="lg" fontWeight="semibold" mb={3}>Nostr Relays</Text>
            <VStack align="stretch" spacing={3}>
              <FormControl>
                <FormLabel>Default Relay</FormLabel>
                <Input defaultValue="wss://relay.damus.io" />
              </FormControl>
              
              <FormControl>
                <FormLabel>Additional Relays</FormLabel>
                <VStack align="stretch" spacing={2}>
                  <Input placeholder="wss://relay.example.com" />
                  <Input placeholder="wss://another.relay.com" />
                </VStack>
              </FormControl>
            </VStack>
          </Box>

          <Divider />

          <Box>
            <Text fontSize="lg" fontWeight="semibold" mb={3}>Privacy</Text>
            <VStack align="stretch" spacing={3}>
              <FormControl display="flex" alignItems="center">
                <FormLabel htmlFor="hide-exact" mb="0" flex="1">
                  Hide exact location
                </FormLabel>
                <Switch id="hide-exact" />
              </FormControl>
              
              <FormControl display="flex" alignItems="center">
                <FormLabel htmlFor="require-approval" mb="0" flex="1">
                  Require approval for new contacts
                </FormLabel>
                <Switch id="require-approval" defaultChecked />
              </FormControl>
            </VStack>
          </Box>

          <Divider />

          <HStack justify="flex-end" spacing={3}>
            <Button variant="ghost">Reset to Defaults</Button>
            <Button colorScheme="blue">Save Settings</Button>
          </HStack>
        </VStack>
      </Box>
    </Box>
  );
}

export default SettingsPage;