'use client';

import { ReactNode } from 'react';

interface SidebarSubItemProps {
    icon?: ReactNode;
    label: string;
    isActive?: boolean;
    isCollapsed?: boolean;
    onClick?: () => void;
}

export const SidebarSubItem = ({
    icon,
    label,
    isActive = false,
    isCollapsed = false,
    onClick
}: SidebarSubItemProps) => {
    return (
        <div
            className={`
        flex items-center gap-3 px-8 py-4 rounded-lg cursor-pointer transition-all duration-200 h-[40px] 
        ${isActive
                    ? 'bg-blue-50 border border-blue-200 text-blue-700'
                    : 'hover:bg-gray-50 text-gray-600'
                }
        ${isCollapsed ? 'justify-center px-2' : 'justify-start'}
      `}
            onClick={onClick}
        >
            {/* Icon */}
            {icon && (
                <div className={`flex-shrink-0 ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
                    {icon}
                </div>
            )}

            {!isCollapsed && (
                <span className={`text-sm ${isActive ? 'text-blue-700 font-medium' : 'text-gray-600'}`}>
                    {label}
                </span>
            )}
        </div>
    );
};
