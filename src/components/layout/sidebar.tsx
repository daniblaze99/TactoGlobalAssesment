'use client';

import Image from 'next/image';
import Logo from "@/assets/images/Logo1 1.png"
import { useAppSelector, useAppDispatch } from '@/hooks/redux';
import { toggleSidebar } from '@/lib/redux/slices/sidebarSlice';
import { LuArrowLeftToLine, LuArrowRightToLine } from "react-icons/lu";
import { SidebarItem, SidebarSubItem } from '@/components/ui';
import protocolIcon from "@/assets/icons/to-do-protocols-icon.svg"
import notificationIcon from "@/assets/icons/notification-icon.png"
import homeIcon from "@/assets/icons/Home-icon.svg"
import UserIcon from "@/assets/icons/user-icon.svg"
import DocumentIcon from "@/assets/icons/document-manager-icon.svg"
import PatientInfoIcon from "@/assets/icons/patient-info-icon.svg"
import AgendaIcon from "@/assets/icons/agenda-icon.svg"
import DepartMentIcon from "@/assets/icons/department-icon.svg"
import phoneIcon from "@/assets/icons/phone-icon.svg"
import knowledgeIcon from "@/assets/icons/knowledge-icon.svg"
import adminIcon from "@/assets/icons/admin-icon.svg"
import superAdminIcon from "@/assets/icons/super-admin-icon.svg"
import englishIcon from "@/assets/icons/english-icon.svg"
import arrowDownIcon from "@/assets/icons/arrow-down-icon.svg"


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
                    icon={<Image src={homeIcon} alt="protocol" width={20} height={20} />}
                    label="Home"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<Image src={UserIcon} alt="protocol" width={20} height={20} />}
                    label="MKVanBinnen"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<Image src={DocumentIcon} alt="protocol" width={20} height={20} />}
                    label="Document Management"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<Image src={PatientInfoIcon} alt="protocol" width={20} height={20} />}
                    label="Patient Information"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<Image src={AgendaIcon} alt="protocol" width={20} height={20} />}
                    label="Agenda"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<Image src={DepartMentIcon} alt="protocol" width={20} height={20} />}
                    label="My Department"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}

                />

                {/* Sub-items for My Department */}
                {isSidebarOpen && (
                    <div className="flex flex-col gap-[30px]" style={{ marginLeft: '62px' }}>
                        <SidebarSubItem
                            label="News"
                            isActive={false}

                        />
                        <SidebarSubItem
                            label="Members"
                            isActive={false}
                        />
                        <SidebarSubItem
                            label="To-Do"
                            isActive={true}
                        />
                        <SidebarSubItem
                            label="Form Task"
                            isActive={false}
                        />
                        <SidebarSubItem
                            label="Agenda"
                            isActive={false}
                        />
                        <SidebarSubItem
                            label="Follow up system"
                            isActive={false}
                        />
                        <SidebarSubItem
                            label="Group Settings"
                            isActive={false}
                            isCollapsed={!isSidebarOpen}
                            hasSubItems={true}
                            isExpanded={false}
                        />
                    </div>
                )}

                <SidebarItem
                    icon={<Image src={phoneIcon} alt="protocol" width={20} height={20} />}
                    label="Phone numbers"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<Image src={protocolIcon} alt="protocol" width={20} height={20} />}
                    label="My to do Protocols"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<Image src={notificationIcon} alt="protocol" width={20} height={20} />}
                    label="My Notifications"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<Image src={knowledgeIcon} alt="protocol" width={20} height={20} />}
                    label="Knowledge Base"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<Image src={superAdminIcon} alt="protocol" width={20} height={20} />}
                    label="Super Admin"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                />

                <SidebarItem
                    icon={<Image src={adminIcon} alt="protocol" width={20} height={20} />}
                    label="Admin"
                    isActive={false}
                    isCollapsed={!isSidebarOpen}
                    hasSubItems={true}
                    isExpanded={false}
                />
            </div>

            {isSidebarOpen && (
                <div className='flex flex-col py-2.5 px-3.5 gap-2 bg-[#CDD6E9] w-[190px] rounded-[10px]' style={{ marginTop: '60px',  marginBottom: '60px', marginLeft: 'auto', marginRight: 'auto', paddingBottom: '10px', paddingTop: '10px', paddingLeft: '14px', paddingRight: '14px' }}>
                    <div className="flex justify-between items-center bg-[#ffffff] rounded-[6px] my-2.5 mx-3.5">
                        <div className="flex items-center gap-2">
                            <Image src={englishIcon} alt="protocol" width={20} height={20} />
                            <span className='text-sm font-medium'>English</span>
                        </div>
                        <Image src={arrowDownIcon} alt="protocol" width={20} height={20} />

                    </div>
                    <div className="flex justify-between items-center bg-[#ffffff] rounded-[6px] my-2.5 mx-3.5">
                        <span className='text-sm font-medium'>Dark Mode</span>
                        <div className="relative w-[30px] h-[18px] bg-[#BAC1CC] rounded-full">
                            <div className="absolute w-[14px] h-[14px] top-[2px] left-[2px] bg-white rounded-full shadow"></div>
                        </div>
                    </div>


                </div>
            )}



        </aside>
    );
};
