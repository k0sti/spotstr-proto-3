import React, { useState } from 'react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  VStack,
  Input,
  Text,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  FormErrorMessage,
  useToast,
} from '@chakra-ui/react';
import { SimpleSigner, ExtensionSigner } from 'applesauce-signers/signers';
import { generateSecretKey, getPublicKey, nip19 } from 'nostr-tools';

interface NewIdentityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (identity: {
    pubkey: string;
    nsec?: string;
    source: 'generated' | 'nsec' | 'signer';
  }) => void;
}

function NewIdentityModal({ isOpen, onClose, onSave }: NewIdentityModalProps) {
  const [method, setMethod] = useState<'generate' | 'nsec' | 'extension'>('generate');
  const [nsecInput, setNsecInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const toast = useToast();

  const handleGenerate = async () => {
    try {
      setIsLoading(true);
      setError('');
      
      // Generate new key pair
      const secretKey = generateSecretKey();
      const pubkey = getPublicKey(secretKey);
      const nsec = nip19.nsecEncode(secretKey);
      
      onSave({
        pubkey,
        nsec,
        source: 'generated',
      });
      
      toast({
        title: 'Identity created',
        description: 'New keys generated successfully',
        status: 'success',
        duration: 3000,
      });
      
      handleClose();
    } catch (err) {
      setError('Failed to generate keys');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNsec = async () => {
    try {
      setIsLoading(true);
      setError('');
      
      if (!nsecInput.startsWith('nsec1')) {
        setError('Invalid nsec format');
        return;
      }
      
      // Decode nsec
      const decoded = nip19.decode(nsecInput);
      if (decoded.type !== 'nsec') {
        setError('Invalid nsec');
        return;
      }
      
      const secretKey = decoded.data as Uint8Array;
      const pubkey = getPublicKey(secretKey);
      
      onSave({
        pubkey,
        nsec: nsecInput,
        source: 'nsec',
      });
      
      toast({
        title: 'Identity imported',
        description: 'Keys imported successfully',
        status: 'success',
        duration: 3000,
      });
      
      handleClose();
    } catch (err) {
      setError('Failed to import nsec');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExtension = async () => {
    try {
      setIsLoading(true);
      setError('');
      
      // Check if extension is available
      if (!window.nostr) {
        setError('No Nostr extension found. Please install Alby, nos2x, or another Nostr signer extension.');
        return;
      }
      
      // Get public key from extension
      const signer = new ExtensionSigner();
      const pubkey = await signer.getPublicKey();
      
      onSave({
        pubkey,
        source: 'signer',
      });
      
      toast({
        title: 'Connected to extension',
        description: 'Successfully connected to Nostr extension',
        status: 'success',
        duration: 3000,
      });
      
      handleClose();
    } catch (err) {
      setError('Failed to connect to extension');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = () => {
    switch (method) {
      case 'generate':
        handleGenerate();
        break;
      case 'nsec':
        handleNsec();
        break;
      case 'extension':
        handleExtension();
        break;
    }
  };

  const handleClose = () => {
    setMethod('generate');
    setNsecInput('');
    setError('');
    setIsLoading(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="md">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>New Identity</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4} align="stretch">
            <RadioGroup value={method} onChange={(val) => setMethod(val as any)}>
              <VStack align="stretch" spacing={3}>
                <Radio value="generate">
                  <VStack align="start" spacing={0}>
                    <Text fontWeight="medium">Generate keys</Text>
                    <Text fontSize="sm" color="gray.500">
                      Generate new Nostr keys
                    </Text>
                  </VStack>
                </Radio>
                
                <Radio value="nsec">
                  <VStack align="start" spacing={0}>
                    <Text fontWeight="medium">Enter nsec</Text>
                    <Text fontSize="sm" color="gray.500">
                      Use existing Nostr keys
                    </Text>
                  </VStack>
                </Radio>
                
                <Radio value="extension">
                  <VStack align="start" spacing={0}>
                    <Text fontWeight="medium">Login with extension</Text>
                    <Text fontSize="sm" color="gray.500">
                      Use Nostr web extension
                    </Text>
                  </VStack>
                </Radio>
              </VStack>
            </RadioGroup>

            {method === 'nsec' && (
              <FormControl isInvalid={!!error}>
                <FormLabel>Enter your nsec</FormLabel>
                <Input
                  type="password"
                  placeholder="nsec1..."
                  value={nsecInput}
                  onChange={(e) => setNsecInput(e.target.value)}
                />
                <FormErrorMessage>{error}</FormErrorMessage>
              </FormControl>
            )}

            {method === 'extension' && error && (
              <Text color="red.500" fontSize="sm">
                {error}
              </Text>
            )}

            {method === 'generate' && (
              <Text fontSize="sm" color="orange.500">
                ⚠️ Important: Save your nsec securely. You'll need it to recover your identity.
              </Text>
            )}
          </VStack>
        </ModalBody>

        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={handleClose}>
            Cancel
          </Button>
          <Button 
            colorScheme="blue" 
            onClick={handleSubmit}
            isLoading={isLoading}
          >
            {method === 'generate' ? 'Generate' :
             method === 'nsec' ? 'Import' :
             'Connect'}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

// Add type declaration for window.nostr
declare global {
  interface Window {
    nostr?: any;
  }
}

export default NewIdentityModal;