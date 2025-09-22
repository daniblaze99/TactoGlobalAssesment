'use client';

import { Box, VStack, Text, Button } from '@chakra-ui/react';
import {
    DocumentText,
    SearchNormal1,
    FolderOpen,
    Calendar,
    User,
    Setting2,
    AddCircle
} from 'iconsax-react';

interface EmptyStateProps {
    icon?: React.ReactNode;
    title: string;
    description?: string;
    actionText?: string;
    onAction?: () => void;
    variant?: 'default' | 'search' | 'data' | 'settings';
}

export const EmptyState = ({
    icon,
    title,
    description,
    actionText,
    onAction,
    variant = 'default'
}: EmptyStateProps) => {
    const getDefaultIcon = () => {
        switch (variant) {
            case 'search':
                return <SearchNormal1 size={48} className="text-gray-400" />;
            case 'data':
                return <DocumentText size={48} className="text-gray-400" />;
            case 'settings':
                return <Setting2 size={48} className="text-gray-400" />;
            default:
                return <FolderOpen size={48} className="text-gray-400" />;
        }
    };

    return (
        <VStack gap={4} py={12} px={6} textAlign="center">
            <Box color="gray.400">
                {icon || getDefaultIcon()}
            </Box>

            <VStack gap={2}>
                <Text fontSize="lg" fontWeight="semibold" color="gray.900">
                    {title}
                </Text>
                {description && (
                    <Text fontSize="sm" color="gray.600" maxW="300px">
                        {description}
                    </Text>
                )}
            </VStack>

            {actionText && onAction && (
                <Button
                    colorScheme="blue"
                    size="sm"
                    onClick={onAction}
                >
                    <AddCircle size={16} />
                    <Text ml={2}>{actionText}</Text>
                </Button>
            )}
        </VStack>
    );
};

// Specific empty state components
export const EmptyTable = ({ onAdd }: { onAdd?: () => void }) => (
    <EmptyState
        icon={<DocumentText size={48} className="text-gray-400" />}
        title="No data available"
        description="There are no items to display. Add some data to get started."
        actionText="Add Item"
        onAction={onAdd}
        variant="data"
    />
);

export const EmptySearch = ({ searchTerm }: { searchTerm?: string }) => (
    <EmptyState
        icon={<SearchNormal1 size={48} className="text-gray-400" />}
        title={searchTerm ? `No results for "${searchTerm}"` : "No search results"}
        description={searchTerm ? "Try adjusting your search terms or filters." : "Enter a search term to find what you're looking for."}
        variant="search"
    />
);

export const EmptyCalendar = ({ onAddEvent }: { onAddEvent?: () => void }) => (
    <EmptyState
        icon={<Calendar size={48} className="text-gray-400" />}
        title="No events scheduled"
        description="You don't have any events scheduled. Create your first event to get started."
        actionText="Add Event"
        onAction={onAddEvent}
    />
);

export const EmptyUsers = ({ onInvite }: { onInvite?: () => void }) => (
    <EmptyState
        icon={<User size={48} className="text-gray-400" />}
        title="No team members"
        description="Invite team members to collaborate and manage tasks together."
        actionText="Invite Members"
        onAction={onInvite}
    />
);

export const EmptyTasks = ({ onAddTask }: { onAddTask?: () => void }) => (
    <EmptyState
        icon={<DocumentText size={48} className="text-gray-400" />}
        title="No tasks yet"
        description="Create your first task to start organizing your work and tracking progress."
        actionText="Add Task"
        onAction={onAddTask}
        variant="data"
    />
);
