'use client';

import { PageWrapper } from "@/components/layout";
import { SearchBar, ViewToggle } from "@/components/ui";
import { VStack, HStack, Text, Box } from '@chakra-ui/react';
import { useState } from "react";

export default function ComponentsDemoPage() {
    const [currentView, setCurrentView] = useState<'grid' | 'list'>('list');
    const [searchValue, setSearchValue] = useState('');

    return (
        <PageWrapper>
            <VStack gap={8} align="stretch">
                <Text fontSize="3xl" fontWeight="bold">Reusable Components Demo</Text>

                {/* Search Bar Demo */}
                <Box p={6} borderWidth="1px" borderRadius="lg" shadow="sm" bg="white">
                    <Text fontSize="xl" fontWeight="semibold" mb={4}>Search Bar Component</Text>
                    <VStack gap={4} align="stretch">
                        <SearchBar
                            placeholder="Search for To-Do"
                            onSearch={(value) => {
                                console.log('Search:', value);
                                setSearchValue(value);
                            }}
                            onClear={() => {
                                console.log('Search cleared');
                                setSearchValue('');
                            }}
                        />
                        <Text fontSize="sm" color="gray.600">
                            Current search value: &quot;{searchValue}&quot;
                        </Text>
                    </VStack>
                </Box>

                {/* View Toggle Demo */}
                <Box p={6} borderWidth="1px" borderRadius="lg" shadow="sm" bg="white">
                    <Text fontSize="xl" fontWeight="semibold" mb={4}>View Toggle Component</Text>
                    <VStack gap={4} align="stretch">
                        <HStack gap={4} align="center">
                            <Text fontSize="sm" color="gray.600">Current view:</Text>
                            <Text fontSize="sm" fontWeight="medium" color="blue.600">
                                {currentView === 'grid' ? 'Grid View' : 'List View'}
                            </Text>
                        </HStack>
                        <ViewToggle
                            currentView={currentView}
                            onViewChange={(view) => {
                                console.log('View changed to:', view);
                                setCurrentView(view);
                            }}
                        />
                    </VStack>
                </Box>

                {/* Combined Usage Example */}
                <Box p={6} borderWidth="1px" borderRadius="lg" shadow="sm" bg="white">
                    <Text fontSize="xl" fontWeight="semibold" mb={4}>Combined Usage Example</Text>
                    <HStack gap={4} align="center" justify="space-between">
                        <SearchBar
                            placeholder="Search items..."
                            onSearch={(value) => console.log('Searching for:', value)}
                        />
                        <ViewToggle
                            currentView={currentView}
                            onViewChange={setCurrentView}
                        />
                    </HStack>
                </Box>

                {/* Usage Instructions */}
                <Box p={6} borderWidth="1px" borderRadius="lg" shadow="sm" bg="gray.50">
                    <Text fontSize="lg" fontWeight="semibold" mb={4}>Usage Instructions</Text>
                    <VStack gap={3} align="stretch">
                        <Box>
                            <Text fontWeight="medium" mb={2}>SearchBar Props:</Text>
                            <Text fontSize="sm" color="gray.600" ml={4}>
                                • placeholder: string (optional)<br />
                                • defaultValue: string (optional)<br />
                                • onSearch: (value: string) =&gt; void (optional)<br />
                                • onClear: () =&gt; void (optional)<br />
                                • className: string (optional)
                            </Text>
                        </Box>
                        <Box>
                            <Text fontWeight="medium" mb={2}>ViewToggle Props:</Text>
                            <Text fontSize="sm" color="gray.600" ml={4}>
                                • currentView: &apos;grid&apos; | &apos;list&apos; (required)<br />
                                • onViewChange: (view: ViewMode) =&gt; void (required)<br />
                                • className: string (optional)
                            </Text>
                        </Box>
                    </VStack>
                </Box>
            </VStack>
        </PageWrapper>
    );
}
