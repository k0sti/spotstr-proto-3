import React, { useState } from 'react';
import {
  Box,
  Button,
  VStack,
  HStack,
  Text,
  useColorModeValue,
  Badge,
  IconButton,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer
} from '@chakra-ui/react';
import { FiPlus, FiMapPin, FiEdit2, FiTrash2 } from 'react-icons/fi';

interface Location {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  timestamp: string;
  accuracy: number;
  shared: boolean;
}

function LocationsPage() {
  const [locations, setLocations] = useState<Location[]>([
    {
      id: '1',
      name: 'Home',
      latitude: 37.7749,
      longitude: -122.4194,
      timestamp: new Date().toISOString(),
      accuracy: 10,
      shared: true
    },
    {
      id: '2',
      name: 'Office',
      latitude: 37.7858,
      longitude: -122.4065,
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      accuracy: 15,
      shared: false
    },
    {
      id: '3',
      name: 'Coffee Shop',
      latitude: 37.7694,
      longitude: -122.4862,
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      accuracy: 20,
      shared: true
    }
  ]);

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };
  
  const addDummyLocation = () => {
    const newLocation: Location = {
      id: crypto.randomUUID(),
      name: `Location ${locations.length + 1}`,
      latitude: 37.7749 + (Math.random() - 0.5) * 0.1,
      longitude: -122.4194 + (Math.random() - 0.5) * 0.1,
      timestamp: new Date().toISOString(),
      accuracy: Math.floor(Math.random() * 30) + 5,
      shared: Math.random() > 0.5
    };
    setLocations([...locations, newLocation]);
  };

  return (
    <Box p={4} maxWidth="1200px" mx="auto">
      <Box
        bg={bgColor}
        borderRadius="lg"
        p={6}
        border="1px solid"
        borderColor={borderColor}
      >
        <VStack align="stretch" spacing={4}>
          <HStack justify="space-between">
            <Text fontSize="2xl" fontWeight="bold">Locations</Text>
            <Button
              leftIcon={<FiPlus />}
              colorScheme="blue"
              onClick={addDummyLocation}
            >
              Add Location
            </Button>
          </HStack>

          <Box overflowX="auto">
            <Table variant="simple">
              <Thead>
                <Tr>
                  <Th>Name</Th>
                  <Th>Coordinates</Th>
                  <Th>Accuracy</Th>
                  <Th>Timestamp</Th>
                  <Th>Status</Th>
                  <Th>Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {locations.map((location) => (
                  <Tr key={location.id}>
                    <Td>
                      <HStack>
                        <FiMapPin />
                        <Text fontWeight="medium">{location.name}</Text>
                      </HStack>
                    </Td>
                    <Td>
                      <Text fontSize="sm" fontFamily="mono">
                        {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="sm">{location.accuracy}m</Text>
                    </Td>
                    <Td>
                      <Text fontSize="sm">{formatTimestamp(location.timestamp)}</Text>
                    </Td>
                    <Td>
                      <Badge colorScheme={location.shared ? 'green' : 'gray'}>
                        {location.shared ? 'Shared' : 'Private'}
                      </Badge>
                    </Td>
                    <Td>
                      <HStack spacing={1}>
                        <IconButton
                          aria-label="Edit location"
                          icon={<FiEdit2 />}
                          size="sm"
                          variant="ghost"
                        />
                        <IconButton
                          aria-label="Delete location"
                          icon={<FiTrash2 />}
                          size="sm"
                          variant="ghost"
                          colorScheme="red"
                        />
                      </HStack>
                    </Td>
                  </Tr>
                ))}
                {locations.length === 0 && (
                  <Tr>
                    <Td colSpan={6}>
                      <Text textAlign="center" color="gray.500">
                        No locations yet. Create your first location to get started.
                      </Text>
                    </Td>
                  </Tr>
                )}
              </Tbody>
            </Table>
          </Box>
        </VStack>
      </Box>
    </Box>
  );
}

export default LocationsPage;