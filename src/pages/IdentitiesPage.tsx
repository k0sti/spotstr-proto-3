import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Button, 
  VStack, 
  HStack, 
  Text, 
  IconButton,
  Badge,
  useToast,
  useColorModeValue,
  useDisclosure,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer
} from '@chakra-ui/react';
import { FiPlus, FiCopy, FiTrash2 } from 'react-icons/fi';
import { nip19 } from 'nostr-tools';
import NewIdentityModal from '../components/NewIdentityModal';

interface Identity {
  id: string;
  source: 'generated' | 'nsec' | 'signer';
  publicKey: string;
  npub: string;
  nsec?: string;
}

function IdentitiesPage() {
  const [identities, setIdentities] = useState<Identity[]>([]);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  useEffect(() => {
    const stored = localStorage.getItem('nostr-identities');
    if (stored) {
      setIdentities(JSON.parse(stored));
    }
  }, []);

  const saveIdentities = (newIdentities: Identity[]) => {
    setIdentities(newIdentities);
    localStorage.setItem('nostr-identities', JSON.stringify(newIdentities));
  };

  const handleSaveIdentity = (identityData: {
    pubkey: string;
    nsec?: string;
    source: 'generated' | 'nsec' | 'signer';
  }) => {
    const npub = nip19.npubEncode(identityData.pubkey);
    
    const newIdentity: Identity = {
      id: crypto.randomUUID(),
      source: identityData.source,
      publicKey: identityData.pubkey,
      npub,
      nsec: identityData.nsec,
    };

    saveIdentities([...identities, newIdentity]);
  };

  const deleteIdentity = (id: string) => {
    const filtered = identities.filter(i => i.id !== id);
    saveIdentities(filtered);
    toast({
      title: 'Identity deleted',
      status: 'info',
      duration: 2000,
    });
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: `${label} copied`,
      status: 'info',
      duration: 1500,
    });
  };

  return (
    <>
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
              <Text fontSize="2xl" fontWeight="bold">Identities</Text>
              <Button
                leftIcon={<FiPlus />}
                colorScheme="blue"
                onClick={onOpen}
              >
                Create New
              </Button>
            </HStack>

            <Box overflowX="auto">
              <Table variant="simple">
                <Thead>
                  <Tr>
                    <Th>Source</Th>
                    <Th>Public Key (npub)</Th>
                    <Th>Private Key</Th>
                    <Th>Actions</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {identities.map((identity) => (
                    <Tr key={identity.id}>
                      <Td>
                        <Badge
                          colorScheme={
                            identity.source === 'generated' ? 'green' : 
                            identity.source === 'nsec' ? 'blue' : 'purple'
                          }
                        >
                          {identity.source}
                        </Badge>
                      </Td>
                      <Td>
                        <HStack>
                          <Text fontSize="sm" fontFamily="mono" noOfLines={1} maxW="300px">
                            {identity.npub}
                          </Text>
                          <IconButton
                            aria-label="Copy npub"
                            icon={<FiCopy />}
                            size="sm"
                            variant="ghost"
                            onClick={() => copyToClipboard(identity.npub, 'npub')}
                          />
                        </HStack>
                      </Td>
                      <Td>
                        {identity.nsec ? (
                          <HStack>
                            <Text fontSize="sm">nsec</Text>
                            <IconButton
                              aria-label="Copy nsec"
                              icon={<FiCopy />}
                              size="sm"
                              variant="ghost"
                              colorScheme="orange"
                              onClick={() => copyToClipboard(identity.nsec!, 'nsec')}
                            />
                          </HStack>
                        ) : (
                          <Text fontSize="sm" color="gray.500">Not available</Text>
                        )}
                      </Td>
                      <Td>
                        <IconButton
                          aria-label="Delete identity"
                          icon={<FiTrash2 />}
                          size="sm"
                          variant="ghost"
                          colorScheme="red"
                          onClick={() => deleteIdentity(identity.id)}
                        />
                      </Td>
                    </Tr>
                  ))}
                  {identities.length === 0 && (
                    <Tr>
                      <Td colSpan={4}>
                        <Text textAlign="center" color="gray.500">
                          No identities yet. Create your first identity to get started.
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
      
      <NewIdentityModal
        isOpen={isOpen}
        onClose={onClose}
        onSave={handleSaveIdentity}
      />
    </>
  );
}

export default IdentitiesPage;