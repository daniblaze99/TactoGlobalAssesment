'use client';

import { PageWrapper } from "@/components/layout";
import {
    LoadingSpinner,
    TableLoadingSkeleton,
    EmptyTable,
    EmptySearch,
    EmptyTasks,
    Button,
    Box
} from "@/components/ui";
import { VStack, HStack, Text } from '@chakra-ui/react';
import { SearchNormal1, Notification, DocumentText } from 'iconsax-react';
import { useState } from "react";

export default function DemoPage() {
    const [showLoading, setShowLoading] = useState(false);
    const [showEmpty, setShowEmpty] = useState(false);

    return (
        <PageWrapper>
            <VStack gap={8} align="stretch">
                <Box>
                    <Text fontSize="2xl" fontWeight="bold" mb={4}>
                        UI/UX Components Demo
                    </Text>
                    <Text color="gray.600">
                        This page demonstrates the loading states, empty states, and consistent icon usage.
                    </Text>
                </Box>

                {/* Loading States Demo */}
                <Box>
                    <Text fontSize="lg" fontWeight="semibold" mb={4}>
                        Loading States
                    </Text>
                    <HStack gap={4} wrap="wrap">
                        <Button onClick={() => setShowLoading(!showLoading)}>
                            Toggle Loading
                        </Button>
                        <LoadingSpinner size="sm" text="Small loading..." />
                        <LoadingSpinner size="md" text="Medium loading..." />
                        <LoadingSpinner size="lg" text="Large loading..." />
                    </HStack>

                    {showLoading && (
                        <Box mt={4} p={4} bg="white" rounded="lg" shadow="sm">
                            <Text mb={4} fontWeight="medium">Table Loading Skeleton:</Text>
                            <TableLoadingSkeleton rows={3} columns={4} />
                        </Box>
                    )}
                </Box>

                {/* Empty States Demo */}
                <Box>
                    <Text fontSize="lg" fontWeight="semibold" mb={4}>
                        Empty States
                    </Text>
                    <HStack gap={4} wrap="wrap">
                        <Button onClick={() => setShowEmpty(!showEmpty)}>
                            Toggle Empty States
                        </Button>
                    </HStack>

                    {showEmpty && (
                        <VStack gap={4} mt={4}>
                            <Box p={4} bg="white" rounded="lg" shadow="sm" w="full">
                                <EmptyTable onAdd={() => console.log('Add item')} />
                            </Box>
                            <Box p={4} bg="white" rounded="lg" shadow="sm" w="full">
                                <EmptySearch searchTerm="test search" />
                            </Box>
                            <Box p={4} bg="white" rounded="lg" shadow="sm" w="full">
                                <EmptyTasks onAddTask={() => console.log('Add task')} />
                            </Box>
                        </VStack>
                    )}
                </Box>

                {/* Icon Consistency Demo */}
                <Box>
                    <Text fontSize="lg" fontWeight="semibold" mb={4}>
                        Icon Consistency (iconsax-reactjs)
                    </Text>
                    <Text color="gray.600" mb={4}>
                        All icons now use iconsax-reactjs for consistency. Check the sidebar and topbar for examples.
                    </Text>
                    <HStack gap={4}>
                        <Button>
                            <SearchNormal1 size={16} />
                            <Text ml={2}>Search Button</Text>
                        </Button>
                        <Button>
                            <Notification size={16} />
                            <Text ml={2}>Notification</Text>
                        </Button>
                        <Button>
                            <DocumentText size={16} />
                            <Text ml={2}>Document</Text>
                        </Button>
                    </HStack>
                </Box>

                {/* Chakra UI Best Practices */}
                <Box>
                    <Text fontSize="lg" fontWeight="semibold" mb={4}>
                        Chakra UI Best Practices
                    </Text>
                    <VStack gap={4} align="stretch">
                        <Box p={4} bg="white" rounded="lg" shadow="sm">
                            <Text fontWeight="medium" mb={2}>Proper gap and layout:</Text>
                            <HStack gap={4}>
                                <Button size="sm" colorScheme="blue">Small</Button>
                                <Button size="md" colorScheme="green">Medium</Button>
                                <Button size="lg" colorScheme="purple">Large</Button>
                            </HStack>
                        </Box>

                        <Box p={4} bg="white" rounded="lg" shadow="sm">
                            <Text fontWeight="medium" mb={2}>Consistent color scheme:</Text>
                            <HStack gap={2}>
                                <Button colorScheme="blue" variant="solid">Solid</Button>
                                <Button colorScheme="blue" variant="outline">Outline</Button>
                                <Button colorScheme="blue" variant="ghost">Ghost</Button>
                            </HStack>
                        </Box>
                    </VStack>
                </Box>
            </VStack>
        </PageWrapper>
    );
}
