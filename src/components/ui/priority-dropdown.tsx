'use client';
import { useState } from 'react';
import { Box, Button, Text, VStack } from '@chakra-ui/react';

interface PriorityDropdownProps {
    value: string;
    onChange: (priority: string) => void;
    onUpdateTableData?: (priority: string) => void;
}

const priorityOptions = [
    {
        value: 'urgent',
        label: 'Urgent',
        icon: null,
        bgColor: '#FF515D',
        iconColor: 'white',
        iconBg: '#FF515D'
    },
    {
        value: 'important',
        label: 'Important',
        icon: null,
        bgColor: '#F6BE38',
        iconColor: 'white',
        iconBg: '#F6BE38'
    },
    {
        value: 'normal',
        label: 'Normal',
        icon: null,
        bgColor: '#75C5C1',
        iconColor: 'white',
        iconBg: '#75C5C1'
    },
    {
        value: 'low',
        label: 'Low',
        icon: null,
        bgColor: '#9CA3AF',
        iconColor: 'white',
        iconBg: '#9CA3AF'
    },
    {
        value: 'clear',
        label: 'Clear',
        icon: null,
        bgColor: '#9CA3AF',
        iconColor: 'white',
        iconBg: '#9CA3AF'
    }
];

export const PriorityDropdown = ({ value, onChange, onUpdateTableData }: PriorityDropdownProps) => {
    const [showDropdown, setShowDropdown] = useState(false);

    const currentOption = priorityOptions.find(option => option.value === value) || priorityOptions[0];

    const handlePriorityChange = (newPriority: string) => {
        onChange(newPriority);
        onUpdateTableData?.(newPriority);
        setShowDropdown(false);
    };

    const getFlagIcon = (priority: string) => {
        switch (priority) {
            case 'urgent':
                return (
                    <Box
                        w="16px"
                        h="16px"
                        bg="#FF515D"
                        borderRadius="2px"
                        position="relative"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                    >
                        <Box
                            w="12px"
                            h="12px"
                            bg="#FF515D"
                            borderRadius="1px"
                            position="relative"
                            style={{
                                clipPath: 'polygon(0 0, 80% 0, 80% 20%, 100% 50%, 80% 80%, 80% 100%, 0 100%)'
                            }}
                        />
                    </Box>
                );
            case 'important':
                return (
                    <Box
                        w="16px"
                        h="16px"
                        bg="#F6BE38"
                        borderRadius="2px"
                        position="relative"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                    >
                        <Box
                            w="12px"
                            h="12px"
                            bg="#F6BE38"
                            borderRadius="1px"
                            position="relative"
                            style={{
                                clipPath: 'polygon(0 0, 80% 0, 80% 20%, 100% 50%, 80% 80%, 80% 100%, 0 100%)'
                            }}
                        />
                    </Box>
                );
            case 'normal':
                return (
                    <Box
                        w="16px"
                        h="16px"
                        bg="#75C5C1"
                        borderRadius="2px"
                        position="relative"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                    >
                        <Box
                            w="12px"
                            h="12px"
                            bg="#75C5C1"
                            borderRadius="1px"
                            position="relative"
                            style={{
                                clipPath: 'polygon(0 0, 80% 0, 80% 20%, 100% 50%, 80% 80%, 80% 100%, 0 100%)'
                            }}
                        />
                    </Box>
                );
            case 'low':
                return (
                    <Box
                        w="16px"
                        h="16px"
                        bg="#9CA3AF"
                        borderRadius="2px"
                        position="relative"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                    >
                        <Box
                            w="12px"
                            h="12px"
                            bg="#9CA3AF"
                            borderRadius="1px"
                            position="relative"
                            style={{
                                clipPath: 'polygon(0 0, 80% 0, 80% 20%, 100% 50%, 80% 80%, 80% 100%, 0 100%)'
                            }}
                        />
                    </Box>
                );
            case 'clear':
                return (
                    <Box
                        w="16px"
                        h="16px"
                        bg="#9CA3AF"
                        borderRadius="full"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                    >
                        <Text color="white" fontSize="xs" fontWeight="bold">✕</Text>
                    </Box>
                );
            default:
                return null;
        }
    };

    return (
        <Box position="relative">
            <Button
                bg={currentOption.bgColor}
                color="white"
                px={3}
                py={1}
                borderRadius="6px"
                height="30px"
                _hover={{ bg: currentOption.bgColor }}
                onClick={() => setShowDropdown(!showDropdown)}
                display="inline-flex"
                alignItems="center"
                justifyContent="center"
                minW="fit-content"
                maxW="200px"
                overflow="hidden"
                position="relative"
            >
                <Box display="flex" alignItems="center" gap={2} w="full" justifyContent="flex-start">
                    {getFlagIcon(currentOption.value)}
                    <Text fontSize="sm" whiteSpace="nowrap" overflow="hidden" textOverflow="ellipsis">
                        {currentOption.label}
                    </Text>
                </Box>
            </Button>
            

            {showDropdown && (
                <Box
                    position="absolute"
                    top="100%"
                    left="0"
                    mt={1}
                    bg="white"
                    borderRadius="6px"
                    boxShadow="lg"
                    border="1px solid #E5E5E5"
                    zIndex={10}
                    minW="200px"
                >
                    <VStack align="stretch" p={2}>
                        {priorityOptions.map((option) => (
                            <Button
                                key={option.value}
                                variant="ghost"
                                justifyContent="flex-start"
                                onClick={() => handlePriorityChange(option.value)}
                                display="flex"
                                alignItems="center"
                                overflow="hidden"
                                w="full"
                            >
                                <Box display="flex" alignItems="center" gap={3} w="full" justifyContent="flex-start">
                                    {getFlagIcon(option.value)}
                                    <Text color="gray.700" whiteSpace="nowrap" overflow="hidden" textOverflow="ellipsis">
                                        {option.label}
                                    </Text>
                                </Box>
                            </Button>
                        ))}
                    </VStack>
                </Box>
            )}
        </Box>
    );
};
