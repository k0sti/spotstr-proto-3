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
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer
} from '@chakra-ui/react';
import { FiPlus, FiCopy, FiKey } from 'react-icons/fi';

// Mock Nostr functions - to be replaced with applesauce later
const generatePrivateKey = () => {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
};

const getPublicKey = (privateKey: string) => {
  // Mock public key generation
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
};

const nip19 = {
  npubEncode: (publicKey: string) => {
    return 'npub1' + publicKey.substring(0, 59);
  },
  nsecEncode: (privateKey: string) => {
    return 'nsec1' + privateKey.substring(0, 59);
  }
};

interface Identity {
  id: string;
  source: 'created' | 'pasted' | 'signer';
  privateKey?: string;
  publicKey: string;
  npub: string;
  nsec?: string;
}

function IdentitiesPage() {
  const [identities, setIdentities] = useState<Identity[]>([]);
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

  const createNewIdentity = () => {
    const privateKey = generatePrivateKey();
    const publicKey = getPublicKey(privateKey);
    const npub = nip19.npubEncode(publicKey);
    const nsec = nip19.nsecEncode(privateKey);

    const newIdentity: Identity = {
      id: crypto.randomUUID(),
      source: 'created',
      privateKey,
      publicKey,
      npub,
      nsec
    };

    saveIdentities([...identities, newIdentity]);
    toast({
      title: 'Identity created',
      status: 'success',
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
              onClick={createNewIdentity}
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
                </Tr>
              </Thead>
              <Tbody>
                {identities.map((identity) => (
                  <Tr key={identity.id}>
                    <Td>
                      <Badge
                        colorScheme={
                          identity.source === 'created' ? 'green' : 
                          identity.source === 'pasted' ? 'blue' : 'purple'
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
                  </Tr>
                ))}
                {identities.length === 0 && (
                  <Tr>
                    <Td colSpan={3}>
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
  );
}

export default IdentitiesPage;