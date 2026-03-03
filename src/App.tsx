import '@mantine/core/styles.css';

import { ColorSchemeScript, createTheme, MantineProvider, Box } from '@mantine/core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PlanetsSummary, PlanetDetail, NotFound } from './pages';
import { AppHeader } from './components';

const queryClient = new QueryClient();
const theme = createTheme({});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ColorSchemeScript defaultColorScheme="auto" />
      <MantineProvider theme={theme} defaultColorScheme="auto">
        <BrowserRouter>
          <Box style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
            <AppHeader />
            <Box style={{ flex: 1, overflow: 'hidden' }}>
              <Routes>
                <Route path="/" element={<Navigate to="/planets" replace />} />
                <Route path="/planets" element={<PlanetsSummary />} />
                <Route path="/planets/:id" element={<PlanetDetail />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Box>
          </Box>
        </BrowserRouter>
        <ReactQueryDevtools initialIsOpen={false} />
      </MantineProvider>
    </QueryClientProvider>
  );
};

// TODO: Build planet filtering by terrain and climate by building filter options with a custom hook and filtering with a custom hook that we have for searchText
// TODO: Check mobile support

export default App;
