'use client';

import { Box, Spinner, VStack, Text, Skeleton, SkeletonText, HStack } from '@chakra-ui/react';




interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    text?: string;
}

export const LoadingSpinner = ({ size = 'md', text }: LoadingSpinnerProps) => {
    return (
        <VStack gap={3} py={8}>
            <Spinner size={size} />
            {text && (
                <Text fontSize="sm" color="gray.600">
                    {text}
                </Text>
            )}
        </VStack>
    );
};

interface LoadingSkeletonProps {
    lines?: number;
    showAvatar?: boolean;
    showButton?: boolean;
}

export const LoadingSkeleton = ({ lines = 3, showAvatar = false, showButton = false }: LoadingSkeletonProps) => {
    return (
        <VStack gap={4} align="stretch" p={4}>
            {Array.from({ length: lines }).map((_, index) => (
                <HStack key={index} gap={4} align="start">
                    {showAvatar && (
                        <Skeleton height="40px" width="40px" borderRadius="full" />
                    )}
                    <Box flex={1}>
                        <Skeleton height="20px" mb={2} />
                        <SkeletonText noOfLines={2} />
                    </Box>
                    {showButton && (
                        <Skeleton height="32px" width="80px" />
                    )}
                </HStack>
            ))}
        </VStack>
    );
};

interface TableLoadingSkeletonProps {
    rows?: number;
    columns?: number;
}

export const TableLoadingSkeleton = ({ rows = 5, columns = 4 }: TableLoadingSkeletonProps) => {
    return (
        <VStack gap={3} align="stretch">
            {/* Header skeleton */}
            <HStack gap={4}>
                {Array.from({ length: columns }).map((_, index) => (
                    <Skeleton key={index} height="20px" flex={1} />
                ))}
            </HStack>

            {/* Rows skeleton */}
            {Array.from({ length: rows }).map((_, rowIndex) => (
                <HStack key={rowIndex} gap={4}>
                    {Array.from({ length: columns }).map((_, colIndex) => (
                        <Skeleton key={colIndex} height="40px" flex={1} />
                    ))}
                </HStack>
            ))}
        </VStack>
    );
};

export const PageLoading = () => {
    return (
        <Box p={6}>
            <VStack gap={6} align="stretch">
                <Skeleton height="40px" width="200px" />
                <Skeleton height="20px" width="300px" />

                <VStack gap={4} align="stretch">
                    <Skeleton height="200px" />
                    <Skeleton height="150px" />
                </VStack>
            </VStack>
        </Box>
    );
};
