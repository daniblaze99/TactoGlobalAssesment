'use client';

import { Box, Text, VStack, HStack, Button} from '@chakra-ui/react';
import { Add } from 'iconsax-react';
import { TaskCard } from './task-card';

interface Task {
    id: string;
    name: string;
    date: string;
    assignee: { name: string; avatar?: string; count?: number }[];
    priority: 'low' | 'normal' | 'important' | 'urgent' | 'clear' | 'medium' | 'high';
    status?: string;
    description?: string;
}

interface KanbanBoardProps {
    tasks: {
        todo: Task[];
        inProgress: Task[];
        complete: Task[];
    };
    onMoreOptions?: (taskId: string) => void;
    onAddTask: (column: 'todo' | 'inProgress' | 'complete') => void; // onAddTask is now a required prop
}

const columnConfig = {
    todo: {
        title: 'To Do',
        bgColor: '#F9F3FF',
        textColor: '#374151'
    },
    inProgress: {
        title: 'In Progress',
        bgColor: '#FEF3C7',
        textColor: '#92400E'
    },
    complete: {
        title: 'Complete',
        bgColor: '#DBEAFE',
        textColor: '#1E40AF'
    }
};

const Column = ({ title, tasks, bgColor, textColor, onAddTask, type }: { title: string; tasks: Task[]; bgColor: string; textColor: string; onAddTask: (column: 'todo' | 'inProgress' | 'complete') => void; type: 'todo' | 'inProgress' | 'complete' }) => (
    <Box flex={1} minW="280px">
        <VStack align="stretch" gap={4}>
            {/* Header */}
            <Box bg={bgColor} p={3} borderRadius="8px" display="flex" justifyContent="space-between" alignItems="center">
                <Text fontSize="sm" fontWeight="medium" color={textColor}>
                    {title} [{tasks.length}]
                </Text>
                <Button size="xs" variant="ghost" onClick={() => onAddTask(type)}>
                    <Add size={16} />
                </Button>
            </Box>

            {/* Task Cards */}
            <VStack align="stretch" gap={3}>
                {tasks.map((task) => (
                    <TaskCard key={task.id} {...task} />
                ))}
            </VStack>

            {/* Add Task Button */}
            <Button variant="outline" size="sm" onClick={() => onAddTask(type)}>
                <Add size={16} />
                <Text ml={2}>Add Task</Text>
            </Button>
        </VStack>
    </Box>
);

export const KanbanBoard = ({ tasks, onAddTask }: KanbanBoardProps) => {
    return (
        <HStack align="start" gap={6} p={4}>
            <Column
                title={columnConfig.todo.title}
                tasks={tasks.todo}
                bgColor={columnConfig.todo.bgColor}
                textColor={columnConfig.todo.textColor}
                onAddTask={onAddTask}
                type="todo"
            />
            <Column
                title={columnConfig.inProgress.title}
                tasks={tasks.inProgress}
                bgColor={columnConfig.inProgress.bgColor}
                textColor={columnConfig.inProgress.textColor}
                onAddTask={onAddTask}
                type="inProgress"
            />
            <Column
                title={columnConfig.complete.title}
                tasks={tasks.complete}
                bgColor={columnConfig.complete.bgColor}
                textColor={columnConfig.complete.textColor}
                onAddTask={onAddTask}
                type="complete"
            />
        </HStack>
    );
};