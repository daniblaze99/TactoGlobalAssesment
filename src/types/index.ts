// Type definitions for the todo application
import { ReactNode } from "react";

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  category?: string;
  tags?: string[];
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  color: string;
  todoCount: number;
  completedCount: number;
  createdAt: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface TodoFilters {
  status: "all" | "pending" | "completed";
  priority: "all" | "low" | "medium" | "high";
  category?: string;
  search?: string;
}

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export type SidebarState = {
  isSidebarOpen: boolean;
};

export interface SidebarItemProps {
  icon?: ReactNode;
  label: string;
  isActive?: boolean;
  isCollapsed?: boolean;
  onClick?: () => void;
  hasSubItems?: boolean;
  isExpanded?: boolean;
  onToggle?: () => void;
}
export interface SidebarSubItemProps {
  icon?: ReactNode;
  label: string;
  isActive?: boolean;
  isCollapsed?: boolean;
  onClick?: () => void;
  hasSubItems?: boolean;
  isExpanded?: boolean;
  onToggle?: () => void;
}

export interface TaskCardProps {
  id: string;
  name: string;
  date: string;
  assignee: { name: string; avatar?: string; count?: number }[];
  priority:
    | "low"
    | "normal"
    | "important"
    | "urgent"
    | "clear"
    | "medium"
    | "high";
  onMoreOptions?: (taskId: string) => void;
}

// View Toggle Props
export type ViewMode = "grid" | "list";

export interface ViewToggleProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  className?: string;
}

// Todo Table Props
export interface TodoItem {
  id: string;
  name: string;
  date: string;
  assignee: { name: string; avatar?: string; count?: number }[];
  priority:
    | "low"
    | "normal"
    | "important"
    | "urgent"
    | "clear"
    | "medium"
    | "high";
  status?: string;
  description?: string;
}

// Search Bar Props
export interface SearchBarProps {
  placeholder?: string;
  defaultValue?: string;
  onSearch?: (value: string) => void;
  onClear?: () => void;
  className?: string;
}
