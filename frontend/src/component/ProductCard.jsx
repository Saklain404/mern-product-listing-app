import { DeleteIcon, EditIcon } from '@chakra-ui/icons';
import {
  Box,
  Button,
  Heading,
  HStack,
  IconButton,
  Image,
  Modal,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  useColorModeValue,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import { useProductStore } from '../store/products';
import { useState } from 'react';
import CreatePage from '../pages/CreatePage';

const ProductCard = ({ product }) => {
  const toast = useToast();

  const { deleteProduct, fetchProducts } = useProductStore();
  const textColor = useColorModeValue('gray.600', 'gray.200');
  const bg = useColorModeValue('white', 'gray.800');
  const { isOpen, onOpen, onClose } = useDisclosure();

  console.log(product, 'product');

  const handleDeleteProduct = async (id) => {
    const { success, message } = await deleteProduct(id);
    // console.log(resp);

    if (!success) {
      toast({
        title: 'Error',
        description: message,
        status: 'error',
        isClosable: true,
      });
    } else {
      toast({
        title: 'Success',
        description: message,
        status: 'success',
        isClosable: true,
      });
    }
    // fetchProducts();
  };

  return (
    <Box
      shadow={'lg'}
      rounded={'lg'}
      overflow={'hidden'}
      transition={'all 0.3s'}
      _hover={{ transform: 'translateY(-5px)', shadow: 'xl' }}
      bg={bg}
    >
      <Image
        src={product?.image}
        alt={product?.name}
        h={48}
        w={'full'}
        objectFit="cover"
      />
      <Box p={4}>
        <Heading as={'h2'} size={'md'} mb={2}>
          {product?.name}
        </Heading>
        <Text fontWeight={'bold'} color={textColor} fontSize={'xl'} mb={4}>
          ${product?.price}
        </Text>
        <HStack spacing={2}>
          <IconButton
            onClick={onOpen}
            icon={<EditIcon />}
            colorScheme={'blue'}
          />
          <IconButton
            onClick={() => handleDeleteProduct(product?._id)}
            icon={<DeleteIcon />}
            colorScheme={'red'}
          />
        </HStack>
      </Box>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Update product</ModalHeader>
          <ModalCloseButton />

          <CreatePage product={product} onClose={onClose} />
          <ModalFooter>
            <Button colorScheme="blue" mr={3} onClick={onClose}>
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default ProductCard;
