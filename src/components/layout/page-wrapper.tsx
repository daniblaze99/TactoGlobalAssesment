'use client';

import { Box } from '@chakra-ui/react';
import { useAppSelector } from '@/hooks/redux';
import { Sidebar } from './sidebar';
import { Topbar } from './topbar';

interface PageWrapperProps {
    children: React.ReactNode;
}

export const PageWrapper = ({ children }: PageWrapperProps) => {
    const isSidebarOpen = useAppSelector((state) => state.sidebar.isSidebarOpen);

    return (
        <>
            <Sidebar />
            <Topbar />
            <Box
                className="min-h-screen"
                style={{
                    marginLeft: isSidebarOpen ? '250px' : '100px',
                    marginTop: '90px', // Height of the topbar
                    paddingLeft: '50px',
                    paddingRight: '50px',
                    paddingTop: '30px',
                    paddingBottom: '30px',
                    backgroundColor: '#F7F7F7',
                    transition: 'margin-left 0.3s ease-in-out'
                }}
            >
                {children}
            </Box>
        </>
    );
};
