'use client';

import {
    Grid as ChakraGrid,
    GridProps as ChakraGridProps,
    GridItem,
    GridItemProps
} from '@chakra-ui/react';
import { forwardRef } from 'react';

export interface GridProps extends ChakraGridProps {
    as?: React.ElementType;
}

export const Grid = forwardRef<HTMLDivElement, GridProps>(
    ({ children, ...props }, ref) => {
        return (
            <ChakraGrid ref={ref} {...props}>
                {children}
            </ChakraGrid>
        );
    }
);

Grid.displayName = 'Grid';

export { GridItem };
export type { GridItemProps };

