'use client';

import { Box, Input } from '@chakra-ui/react';
import { CloseCircle } from 'iconsax-react';
import { useState } from 'react';
import { SearchIcon } from './search-icon';
import { SearchBarProps } from '@/types';



export const SearchBar = ({
    placeholder = "Search for To-Do",
    defaultValue = "",
    onSearch,
    onClear,
    className = ""
}: SearchBarProps) => {
    const [searchValue, setSearchValue] = useState(defaultValue);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchValue(value);
        onSearch?.(value);
    };

    const handleClear = () => {
        setSearchValue('');
        onClear?.();
    };

    return (
        <Box className={`min-w-[200px] ${className}`} position="relative">
            <Input
                type="text"
                placeholder={placeholder}
                value={searchValue}
                onChange={handleInputChange}
                bg="white"
                border="1px solid #CDD6E9"
                borderRadius="10px"
                paddingTop="14px"
                paddingBottom="14px"
                paddingLeft="40px"
                paddingRight={searchValue ? "40px" : "14px"}
                fontSize="sm"
                _focus={{
                    boxShadow: 'none',
                    border: '1px solid #CDD6E9',
                    outline: 'none'
                }}
                _placeholder={{ color: 'gray.500' }}
                _hover={{ border: '1px solid #CDD6E9' }}
            />

            <Box
                position="absolute"
                left="12px"
                top="50%"
                transform="translateY(-50%)"
                pointerEvents="none"
                zIndex={2}
            >
                <SearchIcon
                    size={16}
                    color="#6B7280"
                />
            </Box>

            {searchValue && (
                <Box
                    position="absolute"
                    right="12px"
                    top="50%"
                    transform="translateY(-50%)"
                    cursor="pointer"
                    zIndex={2}
                    onClick={handleClear}
                >
                    <CloseCircle
                        size={16}
                        color="#6B7280"
                    />
                </Box>
            )}
        </Box>
    );
};
