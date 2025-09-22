'use client';
import { SidebarSubItemProps } from "@/types";

export const SidebarSubItem = ({
    icon,
    label,
    isActive = false,
    isCollapsed = false,
    onClick,
    hasSubItems = false,
    isExpanded = false,
    onToggle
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
            onClick={hasSubItems ? onToggle : onClick}
        >
            {/* Icon */}
            {icon && (
                <div className={`flex-shrink-0 ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
                    {icon}
                </div>
            )}

            {!isCollapsed && (
                <span className={`text-sm flex-1 ${isActive ? 'text-blue-700 font-medium' : 'text-gray-600'}`}>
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
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            )}
        </div>
    );
};
