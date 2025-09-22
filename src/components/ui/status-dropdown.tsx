'use client';
import { useState } from 'react';
import { Box, Button, Text, VStack } from '@chakra-ui/react';
// Using simple colored circles instead of SVG imports

interface StatusDropdownProps {
    value: string;
    onChange: (status: string) => void;
    onUpdateTableData?: (status: string) => void;
}

const statusOptions = [
    {
        value: 'To Do',
        label: 'To Do',
        icon: null,
        bgColor: '#D8C9E8',
        iconColor: 'white',
        iconBg: '#D8C9E8'
    },
    {
        value: 'In Progress',
        label: 'In Progress',
        icon: null,
        bgColor: '#F6BE38',
        iconColor: 'white',
        iconBg: '#F6BE38'
    },
    {
        value: 'Complete',
        label: 'Complete',
        icon: null,
        bgColor: '#75C5C1',
        iconColor: 'white',
        iconBg: '#75C5C1'
    }
];

export const StatusDropdown = ({ value, onChange, onUpdateTableData }: StatusDropdownProps) => {
    const [showDropdown, setShowDropdown] = useState(false);

    const currentOption = statusOptions.find(option => option.value === value) || statusOptions[0];

    const handleStatusChange = (newStatus: string) => {
        onChange(newStatus);
        onUpdateTableData?.(newStatus);
        setShowDropdown(false);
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
                    <Box
                        w="20px"
                        h="20px"
                        bg={currentOption.iconBg}
                        borderRadius="full"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        flexShrink={0}
                    >
                        {currentOption.value === 'To Do' && (
                            <Text color="white" fontSize="xs" fontWeight="bold">T</Text>
                        )}
                        {currentOption.value === 'In Progress' && (
                            <Text color="white" fontSize="xs" fontWeight="bold">P</Text>
                        )}
                        {currentOption.value === 'Complete' && (
                            <Text color="white" fontSize="xs">✓</Text>
                        )}
                    </Box>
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
                        {statusOptions.map((option) => (
                            <Button
                                key={option.value}
                                variant="ghost"
                                justifyContent="flex-start"
                                onClick={() => handleStatusChange(option.value)}
                                display="flex"
                                alignItems="center"
                                overflow="hidden"
                                w="full"
                            >
                                <Box display="flex" alignItems="center" gap={3} w="full" justifyContent="flex-start">
                                    <Box
                                        w="20px"
                                        h="20px"
                                        bg={option.iconBg}
                                        borderRadius="full"
                                        display="flex"
                                        alignItems="center"
                                        justifyContent="center"
                                        flexShrink={0}
                                    >
                                        {option.value === 'To Do' && (
                                            <Text color="white" fontSize="xs" fontWeight="bold">T</Text>
                                        )}
                                        {option.value === 'In Progress' && (
                                            <Text color="white" fontSize="xs" fontWeight="bold">P</Text>
                                        )}
                                        {option.value === 'Complete' && (
                                            <Text color="white" fontSize="xs">✓</Text>
                                        )}
                                    </Box>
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
