import {
  Container,
  VStack,
  Text,
  textDecoration,
  SimpleGrid,
} from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { useProductStore } from '../store/products';
import { useEffect } from 'react';
import ProductCard from '../component/ProductCard';

const HomePage = () => {
  const { fetchProducts, products } = useProductStore();
  console.log({ products });

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <Container maxW={'container.xl'} py={12}>
      <VStack column={4}>
        {products?.length > 0 ? (
          <>
            <Text
              fontSize={38}
              fontWeight={'bold'}
              bgGradient={'linear(to-r, cyan.400,blue.500)'}
              bgClip={'text'}
              textAlign={'center'}
            >
              Current products 🚀
            </Text>
            <SimpleGrid
              columns={{
                base: 1,
                md: 2,
                lg: 3,
              }}
              w={'full'}
              spacing={10}
            >
              {products?.map((item) => (
                <ProductCard key={item?.id} product={item} />
              ))}
            </SimpleGrid>
          </>
        ) : (
          <Text
            fontSize="xl"
            textAlign={'center'}
            fontWeight={'bold'}
            color={'gray.500'}
          >
            No products found 😢 {''}
            <Text
              as={'span'}
              color={'blue.500'}
              _hover={{ textDecoration: 'underline' }}
            >
              <Link to="/create">Create a products</Link>
            </Text>
          </Text>
        )}
      </VStack>
    </Container>
  );
};

export default HomePage;
