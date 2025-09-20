'use client';

import { Spinner as ChakraSpinner, SpinnerProps as ChakraSpinnerProps } from '@chakra-ui/react';
import { forwardRef } from 'react';

export interface SpinnerProps extends ChakraSpinnerProps {
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>(
    ({ children, ...props }, ref) => {
        return (
            <ChakraSpinner ref={ref} {...props}>
                {children}
            </ChakraSpinner>
        );
    }
);

Spinner.displayName = 'Spinner';

