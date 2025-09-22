'use client';

import { Button as ChakraButton, ButtonProps as ChakraButtonProps } from '@chakra-ui/react';
import { forwardRef } from 'react';

export interface ButtonProps extends ChakraButtonProps {
    variant?: 'solid' | 'outline' | 'ghost' | 'subtle' | 'surface' | 'plain';
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ children, ...props }, ref) => {
        return (
            <ChakraButton ref={ref} {...props}>
                {children}
            </ChakraButton>
        );
    }
);

Button.displayName = 'Button';
