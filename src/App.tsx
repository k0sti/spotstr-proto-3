import React, { useState, useRef } from 'react';
import { Box, Flex, IconButton, Text, useColorModeValue } from '@chakra-ui/react';
import { FiUser, FiMapPin, FiUsers, FiSettings } from 'react-icons/fi';
import MapBackground from './components/MapBackground';
import IdentitiesPage from './pages/IdentitiesPage';
import LocationsPage from './pages/LocationsPage';
import ContactsPage from './pages/ContactsPage';
import SettingsPage from './pages/SettingsPage';

type Page = 'identities' | 'locations' | 'contacts' | 'settings' | null;

interface MapBackgroundRef {
  clearMarkers: () => void;
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>(null);
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');
  const mapRef = useRef<MapBackgroundRef>(null);

  const handlePageChange = (page: Page) => {
    if (currentPage === page) {
      // Closing the current page
      setCurrentPage(null);
      mapRef.current?.clearMarkers();
    } else {
      setCurrentPage(page);
    }
  };

  return (
    <Box position="relative" height="100vh" width="100vw">
      <MapBackground ref={mapRef} />
      
      <Flex
        position="absolute"
        top={0}
        left={0}
        right={0}
        height="60px"
        bg={bgColor}
        borderBottom="1px solid"
        borderColor={borderColor}
        alignItems="center"
        justifyContent="space-between"
        px={4}
        zIndex={1000}
      >
        <Text fontSize="xl" fontWeight="bold">
          Spotstr
        </Text>
        
        <Flex gap={2}>
          <IconButton
            aria-label="Identities"
            icon={<FiUser />}
            onClick={() => handlePageChange('identities')}
            colorScheme={currentPage === 'identities' ? 'blue' : 'gray'}
            variant={currentPage === 'identities' ? 'solid' : 'ghost'}
          />
          <IconButton
            aria-label="Locations"
            icon={<FiMapPin />}
            onClick={() => handlePageChange('locations')}
            colorScheme={currentPage === 'locations' ? 'blue' : 'gray'}
            variant={currentPage === 'locations' ? 'solid' : 'ghost'}
          />
          <IconButton
            aria-label="Contacts"
            icon={<FiUsers />}
            onClick={() => handlePageChange('contacts')}
            colorScheme={currentPage === 'contacts' ? 'blue' : 'gray'}
            variant={currentPage === 'contacts' ? 'solid' : 'ghost'}
          />
          <IconButton
            aria-label="Settings"
            icon={<FiSettings />}
            onClick={() => handlePageChange('settings')}
            colorScheme={currentPage === 'settings' ? 'blue' : 'gray'}
            variant={currentPage === 'settings' ? 'solid' : 'ghost'}
          />
        </Flex>
      </Flex>

      <Box
        position="absolute"
        top="60px"
        left={0}
        right={0}
        bottom={0}
        overflow="auto"
        zIndex={999}
        pointerEvents="none"
      >
        {currentPage && (
          <Box pointerEvents="auto">
            {currentPage === 'identities' && <IdentitiesPage />}
            {currentPage === 'locations' && <LocationsPage />}
            {currentPage === 'contacts' && <ContactsPage />}
            {currentPage === 'settings' && <SettingsPage />}
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default App;