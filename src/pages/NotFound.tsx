import { Container, Title, Text, Button, Group } from '@mantine/core';
import { useNavigate } from 'react-router-dom';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Container style={{ textAlign: 'center', marginTop: '100px' }}>
      <Title order={1}>404 - Not Found</Title>
      <Text mt="md" mb="xl">The page you entered does not exist in the Coruscant Bank archives.</Text>
      
      <Group justify="center">
        <Button onClick={() => navigate('/planets')} variant="filled" color="blue">
          Return to Planets
        </Button>
      </Group>
    </Container>
  );
};
