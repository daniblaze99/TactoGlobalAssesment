'use client';

import { HStack, Button, Text, Image } from '@chakra-ui/react';

import { useAppSelector } from '@/hooks/redux';
import { LuSearch, LuX, LuBell } from 'react-icons/lu';
import TopBarImage from "@/assets/images/top-bar-stuff.png"
import TopBarLinkIcon from "@/assets/icons/top-bar-icon.svg"

export const Topbar = () => {
    const isSidebarOpen = useAppSelector((state) => state.sidebar.isSidebarOpen);

    return (
        <header
            className="bg-white border-b border-[#CDD6E9] fixed top-0 right-0 z-20 flex items-center justify-between px-6 py-4"
            style={{
                width: isSidebarOpen ? 'calc(100vw - 250px)' : 'calc(100vw - 100px)',
                height: '90px',
                left: isSidebarOpen ? '250px' : '100px',
                transition: 'all 0.3s ease-in-out',
                borderBottom: '1px solid #CDD6E9',
                paddingLeft: '50px',
                paddingRight: '50px',
                paddingTop: '22px',
                paddingBottom: '22px',
            }}
        >



            <div className="flex items-center bg-[#F7F7F7] rounded-[10px] px-3 min-w-[200px]" style={{ border: '1px solid #CDD6E9', paddingTop: '14px', paddingBottom: '14px', paddingLeft: '14px', paddingRight: '14px' }}>
                <LuSearch size={16} className="text-gray-500 mr-2" />
                <input
                    type="text"
                    placeholder="Search..."
                    className="bg-transparent outline-none flex-1 text-sm"
                    defaultValue="M91"
                />
                <LuX size={16} className="text-gray-500 ml-2 cursor-pointer" />
            </div>


            <div className="flex items-center gap-2">

                <Image src={TopBarImage.src} alt="logo" width={214} height={54} />
            </div>


            <div className="flex items-center gap-2">
                <HStack wrap="wrap" gap="6">
                    <Button
                        bg="#41245F"
                        color="white"
                        size="sm"
                        className="hover:bg-opacity-90"
                    >
                        Melding maken
                    </Button>
                    <Button
                        bg="#75C5C1"
                        color="white"
                        size="sm"
                        className="hover:bg-opacity-90"
                    >
                        VIM
                    </Button>
                    <Button
                        bg="#75C5C1"
                        color="white"
                        size="sm"
                        className="hover:bg-opacity-90"
                    >
                        LMS
                    </Button>
                    <Button
                        bg="#75C5C1"
                        color="white"
                        size="sm"
                        className="hover:bg-opacity-90"
                    >
                        BHV
                    </Button>
                    <Button
                        bg="#75C5C1"
                        color="white"
                        size="sm"
                        className="hover:bg-opacity-90"
                    >
                        DataLek
                    </Button>
                    <Button
                        bg="#F7F7F7"
                        color="#F7F7F7"
                        size="sm"
                        className="hover:bg-opacity-90"
                    >
                        <Image src={TopBarLinkIcon.src} alt="logo" width={10} height={10} />
                    </Button>
                </HStack>
            </div>


            {/* User Profile */}
            <div className="flex items-center gap-3">
                <div
                    className="bg-[#F7F7F7]"

                >
                    <LuBell size={16} />
                </div>
                <div className=" bg-[#F7F7F7]  rounded-lg flex gap-4 items-center justify-center hover:bg-gray-50">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-gray-600 text-sm font-medium">P</span>
                    </div>
                    <Text fontSize="sm" fontWeight="medium" className="text-gray-700">
                        Hi Paul
                    </Text>
                    <Button
                        bg="#F7F7F7"
                        color="black"
                        size="sm"
                        className="hover:bg-opacity-90"
                    >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="6,9 12,15 18,9"></polyline>
                        </svg>
                    </Button>
                </div>

            </div>
        </header >
    );
};
