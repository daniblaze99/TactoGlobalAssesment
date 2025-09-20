'use client';

import {
    Box,
    HStack,
    VStack,
    Text,
    Badge,
    IconButton,
    Button,
    Flex,
    Input,
} from '@chakra-ui/react';
import { SearchNormal1, RowHorizontal, DocumentDownload, Add, Flag } from 'iconsax-react';
import { useState } from 'react';
import { TableLoadingSkeleton, EmptyTable } from '@/components/ui';

interface TodoItem {
    id: string;
    name: string;
    date: string;
    assignee: { name: string; avatar?: string; count?: number }[];
    priority: 'low' | 'medium' | 'high';
}

const sampleData: TodoItem[] = [
    {
        id: '1',
        name: 'MKV Intranet V2',
        date: '04/06/2024 - 16/06/2024',
        assignee: [{ name: 'John Doe', count: 21 }],
        priority: 'medium',
    },
    {
        id: '2',
        name: 'Design System',
        date: '23/06/2024 - 24/06/2024',
        assignee: [{ name: 'Jane Smith', count: 2 }],
        priority: 'high',
    },
    {
        id: '3',
        name: 'Medical Appointment',
        date: '16/06/2024 - 18/06/2024',
        assignee: [{ name: 'Mike Johnson' }],
        priority: 'high',
    },
];

const priorityColors = {
    low: { color: 'green', label: 'Medium' },
    medium: { color: 'orange', label: 'Important' },
    high: { color: 'red', label: 'Urgent' },
};

export const TodoTable = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading] = useState(false);

    const tabData = [
        { label: 'To Do', count: 20, data: sampleData },
        { label: 'In Progress', count: 23, data: [] },
        { label: 'Complete', count: 18, data: [] },
    ];

    return (
        <Box bg="white" rounded="lg" shadow="sm" p={6}>
            {/* Header */}
            <Flex justify="space-between" align="center" mb={6}>
                <VStack align="start" gap={1}>
                    <Text fontSize="2xl" fontWeight="bold" color="gray.900">
                        Afdeling Kwaliteit
                    </Text>
                    <HStack gap={2}>
                        <Text fontSize="sm" color="gray.600">1262 x 90</Text>
                        <Box w="8" h="4" bg="gray.300" rounded="full" position="relative">
                            <Box
                                w="3"
                                h="3"
                                bg="blue.500"
                                rounded="full"
                                position="absolute"
                                top="0.5"
                                left="0.5"
                            />
                        </Box>
                    </HStack>
                </VStack>

                <HStack gap={3}>
                    <Button
                        variant="outline"
                        size="sm"
                        color="gray.700"
                    >
                        <DocumentDownload size={16} />
                        <Text ml={2}>Export xlsx</Text>
                    </Button>
                    <Button
                        colorScheme="blue"
                        size="sm"
                    >
                        <Add size={16} />
                        <Text ml={2}>Add Task</Text>
                    </Button>
                </HStack>
            </Flex>

            {/* Search and Tabs */}
            <VStack gap={4} align="stretch" mb={6}>
                <Box maxWidth="300px" position="relative">
                    <SearchNormal1
                        size={16}
                        color="gray.500"
                        style={{
                            position: 'absolute',
                            left: '12px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            pointerEvents: 'none'
                        }}
                    />
                    <Input
                        placeholder="Search for To-Do"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        size="sm"
                        pl="40px"
                    />
                </Box>

                {/* Simple Tabs */}
                <HStack gap={4}>
                    {tabData.map((tab, index) => (
                        <Button
                            key={index}
                            variant={activeTab === index ? "solid" : "outline"}
                            colorScheme={activeTab === index ? "blue" : "gray"}
                            size="sm"
                            onClick={() => setActiveTab(index)}
                        >
                            {tab.label} ({tab.count})
                        </Button>
                    ))}
                </HStack>
            </VStack>

            {/* Table */}
            <Box>
                {isLoading ? (
                    <TableLoadingSkeleton rows={5} columns={5} />
                ) : tabData[activeTab].data.length === 0 ? (
                    <EmptyTable onAdd={() => console.log('Add new task')} />
                ) : (
                    <Box overflowX="auto">
                        <Box as="table" width="100%" border="1px solid" borderColor="gray.200" rounded="md">
                            {/* Table Header */}
                            <Box as="thead" bg="gray.50">
                                <Box as="tr">
                                    <Box as="th" p={3} textAlign="left" fontWeight="medium" color="gray.600">
                                        Name
                                    </Box>
                                    <Box as="th" p={3} textAlign="left" fontWeight="medium" color="gray.600">
                                        Date
                                    </Box>
                                    <Box as="th" p={3} textAlign="left" fontWeight="medium" color="gray.600">
                                        Assignee
                                    </Box>
                                    <Box as="th" p={3} textAlign="left" fontWeight="medium" color="gray.600">
                                        Priority
                                    </Box>
                                    <Box as="th" p={3} width="50px"></Box>
                                </Box>
                            </Box>

                            {/* Table Body */}
                            <Box as="tbody">
                                {tabData[activeTab].data.map((item) => (
                                    <Box
                                        as="tr"
                                        key={item.id}
                                        _hover={{ bg: 'gray.50' }}
                                        borderBottom="1px solid"
                                        borderColor="gray.100"
                                    >
                                        <Box as="td" p={3}>
                                            <Text fontWeight="medium" color="gray.900">
                                                {item.name}
                                            </Text>
                                        </Box>
                                        <Box as="td" p={3}>
                                            <Text fontSize="sm" color="gray.600">
                                                {item.date}
                                            </Text>
                                        </Box>
                                        <Box as="td" p={3}>
                                            <HStack gap={2}>
                                                {item.assignee.map((assignee, index) => (
                                                    <HStack key={index} gap={1}>
                                                        <Box
                                                            w="24px"
                                                            h="24px"
                                                            bg="gray.300"
                                                            rounded="full"
                                                            display="flex"
                                                            alignItems="center"
                                                            justifyContent="center"
                                                            fontSize="xs"
                                                            fontWeight="bold"
                                                        >
                                                            {assignee.name.charAt(0)}
                                                        </Box>
                                                        {assignee.count && (
                                                            <Badge
                                                                size="xs"
                                                                colorScheme="blue"
                                                                borderRadius="full"
                                                                minW="16px"
                                                                h="16px"
                                                                fontSize="xs"
                                                            >
                                                                {assignee.count}
                                                            </Badge>
                                                        )}
                                                    </HStack>
                                                ))}
                                            </HStack>
                                        </Box>
                                        <Box as="td" p={3}>
                                            <HStack gap={2}>
                                                <Flag
                                                    size={12}
                                                    color={
                                                        priorityColors[item.priority].color === 'green'
                                                            ? '#22c55e'
                                                            : priorityColors[item.priority].color === 'orange'
                                                                ? '#f97316'
                                                                : '#ef4444'
                                                    }
                                                />
                                                <Text fontSize="sm" color="gray.600">
                                                    {priorityColors[item.priority].label}
                                                </Text>
                                            </HStack>
                                        </Box>
                                        <Box as="td" p={3}>
                                            <IconButton
                                                aria-label="More options"
                                                variant="ghost"
                                                size="sm"
                                            >
                                                <RowHorizontal size={16} />
                                            </IconButton>
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    </Box>
                )}
            </Box>

            {/* Pagination */}
            <Flex justify="space-between" align="center" mt={6}>
                <HStack gap={2}>
                    <Button size="xs" variant="outline">
                        &lt;&lt;
                    </Button>
                    <Button size="xs" variant="outline">
                        &lt;
                    </Button>
                    <Button size="xs" colorScheme="blue">
                        1
                    </Button>
                    <Button size="xs" variant="outline">
                        2
                    </Button>
                    <Button size="xs" variant="outline">
                        3
                    </Button>
                    <Button size="xs" variant="outline">
                        4
                    </Button>
                    <Button size="xs" variant="outline">
                        5
                    </Button>
                    <Text fontSize="sm" color="gray.500">...</Text>
                    <Button size="xs" variant="outline">
                        100
                    </Button>
                    <Button size="xs" variant="outline">
                        &gt;
                    </Button>
                    <Button size="xs" variant="outline">
                        &gt;&gt;
                    </Button>
                </HStack>

                <HStack gap={2}>
                    <Text fontSize="sm" color="gray.600">Rows Per page:</Text>
                    <select style={{ width: '60px', padding: '4px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '12px' }}>
                        <option value="10">10</option>
                        <option value="25">25</option>
                        <option value="50">50</option>
                        <option value="100">100</option>
                    </select>
                </HStack>
            </Flex>
        </Box>
    );
};