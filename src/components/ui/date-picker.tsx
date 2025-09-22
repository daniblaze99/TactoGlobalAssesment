'use client';
import { useState } from 'react';
import { Box, Button, HStack, Text, VStack, Input, IconButton } from '@chakra-ui/react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

interface DatePickerProps {
    value: string;
    onChange: (date: string) => void;
    placeholder?: string;
    width?: string;
}

const quickSelectOptions = [
    { label: 'Today', value: 'today' },
    { label: 'Tomorrow', value: 'tomorrow' },
    { label: 'This Weekend', value: 'this-weekend' },
    { label: 'Next Week', value: 'next-week' },
    { label: 'Next Weekend', value: 'next-weekend' },
    { label: '2 Week', value: '2-week' },
    { label: '4 Week', value: '4-week' },
];

export const DatePicker = ({ value, onChange, placeholder = "DD/MM/YYYY", width = "200px" }: DatePickerProps) => {
    const [showCalendar, setShowCalendar] = useState(false);
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days = [];

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }

        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(new Date(year, month, day));
        }

        return days;
    };

    const handleDateSelect = (date: Date) => {
        onChange(formatDate(date));
        setShowCalendar(false);
    };

    const handleQuickSelect = (option: string) => {
        const today = new Date();
        let selectedDate = new Date();

        switch (option) {
            case 'today':
                selectedDate = today;
                break;
            case 'tomorrow':
                selectedDate = new Date(today.getTime() + 24 * 60 * 60 * 1000);
                break;
            case 'this-weekend':
                const daysUntilSaturday = (6 - today.getDay()) % 7;
                selectedDate = new Date(today.getTime() + daysUntilSaturday * 24 * 60 * 60 * 1000);
                break;
            case 'next-week':
                selectedDate = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
                break;
            case 'next-weekend':
                const nextWeekend = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
                const daysUntilNextSaturday = (6 - nextWeekend.getDay()) % 7;
                selectedDate = new Date(nextWeekend.getTime() + daysUntilNextSaturday * 24 * 60 * 60 * 1000);
                break;
            case '2-week':
                selectedDate = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000);
                break;
            case '4-week':
                selectedDate = new Date(today.getTime() + 28 * 24 * 60 * 60 * 1000);
                break;
        }

        onChange(formatDate(selectedDate));
        setShowCalendar(false);
    };

    const navigateMonth = (direction: 'prev' | 'next') => {
        const newMonth = new Date(currentMonth);
        if (direction === 'prev') {
            newMonth.setMonth(newMonth.getMonth() - 1);
        } else {
            newMonth.setMonth(newMonth.getMonth() + 1);
        }
        setCurrentMonth(newMonth);
    };

    const days = getDaysInMonth(currentMonth);
    const dayNames = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

    return (
        <Box position="relative" width={width}>
            <Input
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                border="none"
                color="gray.400"
                _focus={{ boxShadow: 'none', border: 'none' }}
                width="100%"
                onClick={() => setShowCalendar(!showCalendar)}
                cursor="pointer"
            />

            {showCalendar && (
                <Box
                    position="absolute"
                    top="100%"
                    left="0"
                    mt={1}
                    bg="white"
                    borderRadius="8px"
                    boxShadow="lg"
                    border="1px solid #E5E5E5"
                    zIndex={20}
                    minW="400px"
                    p={4}
                >
                    <HStack gap={4} align="start">
                        {/* Quick Select Panel */}
                        <VStack align="stretch" gap={2} minW="150px">
                            <Text fontSize="sm" fontWeight="medium" color="gray.700" mb={2}>
                                Quick Select
                            </Text>
                            {quickSelectOptions.map((option) => (
                                <Button
                                    key={option.value}
                                    variant="ghost"
                                    size="sm"
                                    justifyContent="flex-start"
                                    onClick={() => handleQuickSelect(option.value)}
                                    _hover={{ bg: 'gray.50' }}
                                >
                                    <Text fontSize="sm" color="gray.700">
                                        {option.label}
                                    </Text>
                                </Button>
                            ))}
                        </VStack>

                        {/* Calendar Panel */}
                        <VStack align="stretch" gap={3} flex="1">
                            {/* Calendar Header */}
                            <HStack justify="space-between" align="center">
                                <IconButton
                                    aria-label="Previous month"
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => navigateMonth('prev')}
                                >
                                    <HiChevronLeft />
                                </IconButton>
                                <Text fontSize="lg" fontWeight="medium">
                                    {currentMonth.toLocaleDateString('en-US', {
                                        month: 'long',
                                        year: 'numeric'
                                    })}
                                </Text>
                                <IconButton
                                    aria-label="Next month"
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => navigateMonth('next')}
                                >
                                    <HiChevronRight />
                                </IconButton>
                            </HStack>

                            {/* Day Names */}
                            <HStack gap={0} justify="space-between">
                                {dayNames.map((day) => (
                                    <Box key={day} w="40px" textAlign="center">
                                        <Text fontSize="xs" color="gray.500" fontWeight="medium">
                                            {day}
                                        </Text>
                                    </Box>
                                ))}
                            </HStack>

                            {/* Calendar Grid */}
                            <Box display="grid" gridTemplateColumns="repeat(7, 1fr)" gap={1}>
                                {days.map((day, index) => (
                                    <Button
                                        key={index}
                                        size="sm"
                                        variant="ghost"
                                        w="40px"
                                        h="32px"
                                        fontSize="sm"
                                        onClick={() => day && handleDateSelect(day)}
                                        bg={day ? 'transparent' : 'transparent'}
                                        color={day ? 'gray.700' : 'transparent'}
                                        _hover={day ? { bg: 'blue.50' } : {}}
                                        disabled={!day}
                                    >
                                        {day ? day.getDate() : ''}
                                    </Button>
                                ))}
                            </Box>
                        </VStack>
                    </HStack>
                </Box>
            )}
        </Box>
    );
};
