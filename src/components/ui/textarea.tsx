'use client';

import { Textarea as ChakraTextarea, TextareaProps as ChakraTextareaProps } from '@chakra-ui/react';
import { forwardRef } from 'react';

export interface TextareaProps extends ChakraTextareaProps {
    resize?: 'horizontal' | 'vertical' | 'both' | 'none';
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ children, ...props }, ref) => {
        return (
            <ChakraTextarea ref={ref} {...props}>
                {children}
            </ChakraTextarea>
        );
    }
);

Textarea.displayName = 'Textarea';

