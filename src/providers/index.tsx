'use client';

import queryClient from '@/config/tanstack-query';

import { ChakraProvider, defaultSystem } from '@chakra-ui/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '@/lib/redux/store';
import { ReactNode } from 'react';

const Providers = ({ children }: { children: ReactNode }) => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <NuqsAdapter>

            <ChakraProvider value={defaultSystem}>
              {children}

            </ChakraProvider>

          </NuqsAdapter>
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
};

export default Providers;