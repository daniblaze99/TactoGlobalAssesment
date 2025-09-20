'use client';
import { ReactNode } from 'react';
import { LuBuilding2 } from 'react-icons/lu';

interface SidebarItemProps {
    icon?: ReactNode;
    label: string;
    isActive?: boolean;
    isCollapsed?: boolean;
    onClick?: () => void;
    hasSubItems?: boolean;
    isExpanded?: boolean;
    onToggle?: () => void;
}

export const SidebarItem = ({
    icon = <LuBuilding2 size={20} />,
    label,
    isActive = false,
    isCollapsed = false,
    onClick,
    hasSubItems = false,
    isExpanded = false,
    onToggle
}: SidebarItemProps) => {
    return (
        <div
            className={`
        flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-200
        ${isActive
                    ? 'bg-blue-50 border border-blue-200 text-blue-700'
                    : 'hover:bg-gray-50 text-gray-700'
                }
        ${isCollapsed ? 'justify-center px-2' : 'justify-start'}
      `}
            onClick={hasSubItems ? onToggle : onClick}
        >
    
            <div className={`flex-shrink-0 ${isActive ? 'text-blue-600' : 'text-gray-600'}`}>
                {icon}
            </div>

           
            {!isCollapsed && (
                <span className={`text-sm font-semibold flex-1 ${isActive ? 'text-blue-700' : 'text-gray-700'}`}>
                    {label}
                </span>
            )}

            {/* Expand/Collapse arrow for sub-items */}
            {hasSubItems && !isCollapsed && (
                <div className="flex-shrink-0">
                    <svg
                        className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </div>
            )}
        </div>
    );
};
