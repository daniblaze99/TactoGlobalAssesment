'use client';

import Image from 'next/image';
import Logo from "@/assets/images/Logo1 1.png"
import { useAppSelector, useAppDispatch } from '@/hooks/redux';
import { toggleSidebar } from '@/lib/redux/slices/sidebarSlice';
import { LuArrowLeftToLine, LuArrowRightToLine, LuFileText, LuUsers, LuCalendar, LuBuilding2, LuBell, LuPhone, LuBookOpen, LuShield } from "react-icons/lu";
import { SidebarItem, SidebarSubItem } from '@/components/ui';



export const Sidebar = () => {
    const isSidebarOpen = useAppSelector((state) => state.sidebar.isSidebarOpen);
    const dispatch = useAppDispatch();

    const handleToggle = () => {
        dispatch(toggleSidebar({ isOpen: !isSidebarOpen }));
    };


    return (
        <aside
            className={`h-[100vh] bg-white px-8 fixed left-0 top-0 z-10 overflow-y-auto transition-all duration-300 ${isSidebarOpen ? 'w-[250px]' : 'w-[100px]'}`}
            style={{ borderRight: '1px solid #CDD6E9' }}
        >


            <div className="flex justify-between items-center" style={{ marginTop: '20px', marginLeft: isSidebarOpen ? '40px' : 'auto', marginRight: isSidebarOpen ? 'auto' : 'auto', paddingLeft: '10px', paddingRight: '10px' }}>
                {isSidebarOpen ? (
                    <>
                        <Image src={Logo} alt="logo" width={135} height={54} />
                        <LuArrowLeftToLine
                            width={15}
                            height={11}
                            onClick={handleToggle}
                            style={{ cursor: 'pointer' }}
                        />
                    </>
                ) : (
                    <div className="flex justify-center items-center w-full">
                        <LuArrowRightToLine
                            size={24}
                            onClick={handleToggle}
                            style={{ cursor: 'pointer' }}
                        />
                    </div>
                )}
            </div>


            <div className='flex flex-col gap-8' style={{ marginTop: '60px', marginLeft: isSidebarOpen ? '30px' : 'auto', marginRight: isSidebarOpen ? 'auto' : 'auto' }}>
                <SidebarItem
                    icon={<LuFileText size={20} />}
                    label="Home"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<LuFileText size={20} />}
                    label="MKVanBinnen"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<LuFileText size={20} />}
                    label="Document Management"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<LuUsers size={20} />}
                    label="Patient Information"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<LuCalendar size={20} />}
                    label="Agenda"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<LuBuilding2 size={20} />}
                    label="My Department"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}

                />

                {/* Sub-items for My Department */}
                {isSidebarOpen && (
                    <div className="flex flex-col gap-[30px]" style={{ marginLeft: '62px' }}>
                        <SidebarSubItem
                            icon={<LuFileText size={16} />}
                            label="News"
                            isActive={false}

                        />
                        <SidebarSubItem
                            icon={<LuFileText size={16} />}
                            label="Members"
                            isActive={false}
                        />
                        <SidebarSubItem
                            icon={<LuCalendar size={16} />}
                            label="To-Do"
                            isActive={true}
                        />
                        <SidebarSubItem
                            icon={<LuShield size={16} />}
                            label="Form Task"
                            isActive={false}
                        />
                        <SidebarSubItem
                            icon={<LuShield size={16} />}
                            label="Agenda"
                            isActive={false}
                        />
                        <SidebarSubItem
                            icon={<LuShield size={16} />}
                            label="Follow up system"
                            isActive={false}
                        />
                        <SidebarSubItem
                            icon={<LuShield size={16} />}
                            label="Group Settings"
                            isActive={false}
                        />
                    </div>
                )}

                <SidebarItem
                    icon={<LuPhone size={20} />}
                    label="Phone numbers"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<LuFileText size={20} />}
                    label="My to do Protocols"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<LuBell size={20} />}
                    label="My Notifications"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<LuBookOpen size={20} />}
                    label="Knowledge Base"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<LuShield size={20} />}
                    label="Super Admin"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />


                <SidebarItem
                    icon={<LuShield size={20} />}
                    label="Admin"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                    hasSubItems={true}
                    isExpanded={false}
                />
            </div>

            {/* Additional Items */}
            {isSidebarOpen && (
                <div className='flex flex-col py-2.5 px-3.5 gap-2 bg-[#CDD6E9] w-[190px] rounded-[10px]' style={{ marginTop: '60px', marginLeft: 'auto', marginRight: 'auto', paddingBottom: '10px', paddingTop: '10px', paddingLeft: '14px', paddingRight: '14px' }}>
                    <div className="flex justify-between items-center bg-[#ffffff] ">
                        <span className='text-sm font-medium'>English</span>

                        <LuShield size={20} />
                    </div>
                    <div className="flex justify-between items-center bg-[#ffffff] ">
                        <span className='text-sm font-medium'>Dark Mode</span>
                        <LuShield size={20} />
                    </div>


                </div>
            )}



        </aside>
    );
};
