'use client';

import { Button, Box } from '@chakra-ui/react';
import { TfiLayoutColumn2 } from 'react-icons/tfi';
import { TbLayoutList } from "react-icons/tb";
import { ViewToggleProps } from '@/types';



export const ViewToggle = ({ currentView, onViewChange, className = "" }: ViewToggleProps) => {
    return (
        <Box
            className={`flex items-center bg-white rounded-[10px] border border-gray-200 ${className}`}
        >
            <Button
                variant="ghost"
                size="sm"
                p={2}
                onClick={() => onViewChange('grid')}
                bg={currentView === 'grid' ? '#75C5C1' : 'white'}
                color={currentView === 'grid' ? 'white' : 'gray.600'}
                border="1px solid #CDD6E9"
                borderRight="none"
                borderTopRightRadius="0"
                borderBottomRightRadius="0"
                _hover={{
                    bg: currentView === 'grid' ? '#75C5C1' : 'gray.50'
                }}
                _active={{
                    bg: currentView === 'grid' ? '#75C5C1' : 'gray.100'
                }}
            >
                <TfiLayoutColumn2 />            </Button>

            <Button
                variant="ghost"
                size="sm"
                p={2}
                onClick={() => onViewChange('list')}
                bg={currentView === 'list' ? '#75C5C1' : 'white'}
                color={currentView === 'list' ? 'white' : 'gray.600'}
                border="1px solid #CDD6E9"
                borderTopLeftRadius="0"
                borderBottomLeftRadius="0"
                _hover={{
                    bg: currentView === 'list' ? '#75C5C1' : 'gray.50'
                }}
                _active={{
                    bg: currentView === 'list' ? '#75C5C1' : 'gray.100'
                }}
            >
                <TbLayoutList />

            </Button>
        </Box>
    );
};
