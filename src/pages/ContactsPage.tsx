import React, { useState } from 'react';
import {
  Box,
  Button,
  VStack,
  HStack,
  Text,
  Avatar,
  useColorModeValue,
  IconButton,
  useToast,
  Input,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  FormControl,
  FormLabel,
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

// Mock Nostr functions - to be replaced with applesauce later
const nip19 = {
  decode: (npub: string) => {
    if (!npub.startsWith('npub1')) {
      throw new Error('Invalid npub format');
    }
    return {
      type: 'npub',
      data: npub.substring(5, 64) // Mock decoded data
    };
  },
  npubEncode: (publicKey: string) => {
    return 'npub1' + publicKey.substring(0, 59);
  }
};

interface Contact {
  id: string;
  displayName: string;
  publicKey: string;
  npub: string;
  profileImage?: string;
}

function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: '1',
      displayName: 'Alice',
      publicKey: '7e7e9c42a91bfef19fa929e5fda1b72e0ebc1a4c1141673e2794234d86addf4e',
      npub: 'npub10el5rp4frvl0r8lf9827l6xm9e8tr2dvy29x8e3eg533mzx6ma8qnfnvpv',
      profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice'
    },
    {
      id: '2',
      displayName: 'Bob',
      publicKey: '6e468422dfb74a5738702a8823b9b28168abab8655faacb6853cd0ee15deee93',
      npub: 'npub1de5xyghdk696wuczs2yzhjun2xs6h2ux2h7j636r56wz20wa66fs4y90nc',
      profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob'
    }
  ]);

  const [newContactNpub, setNewContactNpub] = useState('');
  const [newContactName, setNewContactName] = useState('');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: `${label} copied`,
      status: 'info',
      duration: 1500,
    });
  };

  const addContact = () => {
    try {
      let publicKey: string;
      
      if (newContactNpub.startsWith('npub1')) {
        const decoded = nip19.decode(newContactNpub);
        if (decoded.type !== 'npub') {
          throw new Error('Invalid npub format');
        }
        publicKey = decoded.data as string;
      } else {
        publicKey = newContactNpub;
      }

      const npub = newContactNpub.startsWith('npub1') 
        ? newContactNpub 
        : nip19.npubEncode(publicKey);

      const newContact: Contact = {
        id: crypto.randomUUID(),
        displayName: newContactName || `Contact ${contacts.length + 1}`,
        publicKey,
        npub,
        profileImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${publicKey}`
      };

      setContacts([...contacts, newContact]);
      setNewContactNpub('');
      setNewContactName('');
      onClose();

      toast({
        title: 'Contact added',
        status: 'success',
        duration: 2000,
      });
    } catch (error) {
      toast({
        title: 'Invalid public key or npub',
        status: 'error',
        duration: 3000,
      });
    }
  };

  const removeContact = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
    toast({
      title: 'Contact removed',
      status: 'info',
      duration: 2000,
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
            <Text fontSize="2xl" fontWeight="bold">Contacts</Text>
            <Button
              leftIcon={<FiPlus />}
              colorScheme="blue"
              onClick={onOpen}
            >
              Add Contact
            </Button>
          </HStack>

          <Box overflowX="auto">
            <Table variant="simple">
              <Thead>
                <Tr>
                  <Th>Profile</Th>
                  <Th>Display Name</Th>
                  <Th>Public Key (npub)</Th>
                  <Th>Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {contacts.map((contact) => (
                  <Tr key={contact.id}>
                    <Td>
                      <Avatar
                        size="sm"
                        src={contact.profileImage}
                        name={contact.displayName}
                      />
                    </Td>
                    <Td>
                      <Text fontWeight="medium">{contact.displayName}</Text>
                    </Td>
                    <Td>
                      <HStack>
                        <Text fontSize="sm" fontFamily="mono" noOfLines={1} maxW="400px">
                          {contact.npub}
                        </Text>
                        <IconButton
                          aria-label="Copy npub"
                          icon={<FiCopy />}
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(contact.npub, 'npub')}
                        />
                      </HStack>
                    </Td>
                    <Td>
                      <IconButton
                        aria-label="Remove contact"
                        icon={<FiTrash2 />}
                        size="sm"
                        variant="ghost"
                        colorScheme="red"
                        onClick={() => removeContact(contact.id)}
                      />
                    </Td>
                  </Tr>
                ))}
                {contacts.length === 0 && (
                  <Tr>
                    <Td colSpan={4}>
                      <Text textAlign="center" color="gray.500">
                        No contacts yet. Add your first contact to get started.
                      </Text>
                    </Td>
                  </Tr>
                )}
              </Tbody>
            </Table>
          </Box>
        </VStack>
      </Box>

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Add New Contact</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel>Display Name</FormLabel>
                <Input
                  placeholder="Enter contact name"
                  value={newContactName}
                  onChange={(e) => setNewContactName(e.target.value)}
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Public Key (npub or hex)</FormLabel>
                <Input
                  placeholder="npub1... or hex public key"
                  value={newContactNpub}
                  onChange={(e) => setNewContactNpub(e.target.value)}
                />
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Cancel
            </Button>
            <Button 
              colorScheme="blue" 
              onClick={addContact}
              isDisabled={!newContactNpub}
            >
              Add Contact
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}

export default ContactsPage;