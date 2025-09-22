'use client';
import { TaskCardProps } from '@/types';
import { Box, Text, HStack, Badge, IconButton, VStack } from '@chakra-ui/react';
import { Flag, RowHorizontal } from 'iconsax-react';


const priorityColors = {
    low: { color: '#9CA3AF', label: 'Low', bgColor: '#F3F4F6' },
    normal: { color: '#75C5C1', label: 'Normal', bgColor: '#E9F5F7' },
    important: { color: '#F6BE38', label: 'Important', bgColor: '#FBF4E4' },
    urgent: { color: '#FF515D', label: 'Urgent', bgColor: '#FEE2E2' },
    clear: { color: '#9CA3AF', label: 'Clear', bgColor: '#F3F4F6' },
    medium: { color: '#F6BE38', label: 'Important', bgColor: '#FBF4E4' },
    high: { color: '#FF515D', label: 'Urgent', bgColor: '#FEE2E2' },
};

export const TaskCard = ({ id, name, date, assignee, priority, onMoreOptions }: TaskCardProps) => {
    const priorityConfig = priorityColors[priority] || priorityColors.low;

    return (
        <Box
            bg="white"
            border="1px solid #E5E7EB"
            borderRadius="8px"
            p={4}
            shadow="sm"
            _hover={{ shadow: 'md' }}
            transition="all 0.2s"
        >
            {/* Task Name */}
            <Text fontSize="sm" fontWeight="medium" color="gray.900" mb={3}>
                {name}
            </Text>

            {/* Date */}
            <HStack gap={2} mb={3}>
                <Text fontSize="xs" color="gray.600">
                    📅 {date}
                </Text>
            </HStack>

            {/* Assignee and Priority Row */}
            <VStack justify="space-between" align="start">
                {/* Assignees */}
                <HStack gap={1}>
                    {assignee.map((person, index) => (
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
                                {person.name.charAt(0)}
                            </Box>
                            {person.count && (
                                <Badge
                                    size="xs"
                                    colorScheme="blue"
                                    borderRadius="full"
                                    minW="16px"
                                    h="16px"
                                    fontSize="xs"
                                >
                                    {person.count}
                                </Badge>
                            )}
                        </HStack>
                    ))}
                </HStack>

                {/* Priority and More Options */}
                <HStack gap={2}>
                    {/* Priority Badge */}
                    <Box
                        bg={priorityConfig.bgColor}
                        px={2}
                        py={1}
                        borderRadius="4px"
                        display="flex"
                        alignItems="center"
                        gap={1}
                    >
                        <Flag
                            size={12}
                            color={priorityConfig.color}
                        />
                        <Text fontSize="xs" color={priorityConfig.color} fontWeight="medium">
                            {priorityConfig.label}
                        </Text>
                    </Box>

                    {/* More Options */}
                    <IconButton
                        aria-label="More options"
                        variant="ghost"
                        size="xs"
                        onClick={() => onMoreOptions?.(id)}
                    >
                        <RowHorizontal size={16} />
                    </IconButton>
                </HStack>
            </VStack>
        </Box>
    );
};
