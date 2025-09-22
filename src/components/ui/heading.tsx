'use client';

import { Heading as ChakraHeading, HeadingProps as ChakraHeadingProps } from '@chakra-ui/react';
import { forwardRef } from 'react';

export interface HeadingProps extends ChakraHeadingProps {
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
    ({ children, ...props }, ref) => {
        return (
            <ChakraHeading ref={ref} {...props}>
                {children}
            </ChakraHeading>
        );
    }
);

Heading.displayName = 'Heading';

