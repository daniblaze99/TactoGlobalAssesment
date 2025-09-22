'use client';
import {
    Box,
    HStack,
    VStack,
    Text,
    Badge,
    IconButton,
    Button,
    Flex,
    Dialog,
    Portal,
    CloseButton,
    Input,
    Textarea,
} from '@chakra-ui/react';
import { Flag } from 'iconsax-react';
import { useState } from 'react';
import { TableLoadingSkeleton, EmptyTable, ViewToggle, KanbanBoard, SearchBar, DatePicker, PriorityDropdown } from '@/components/ui';
import { HiArrowLeft, HiOutlineUpload, HiOutlineViewGrid, HiOutlineViewList, HiPlus } from 'react-icons/hi';
import { TodoItem } from '@/types';
import { sampleData } from '@/tableData/table-data';
import Image from 'next/image';
import calendarIcon from "@/assets/icons/calendar-icon.svg";
import filterIcon from "@/assets/icons/filter-icon.svg";
import toggleIcon from "@/assets/icons/toggle-icon.svg";
import statusIcon from "@/assets/icons/status-icon.svg";
import DateIcon from "@/assets/icons/date-icon.svg";
import AssigneeIcon from "@/assets/icons/assignee-icon.svg";
import PriorityIcon from "@/assets/icons/priority-icon.svg";
import DescriptionIcon from "@/assets/icons/description-icon.svg";
import { StatusDropdown } from '../ui/status-dropdown';



const priorityColors = {
    low: { color: '#9CA3AF', label: 'Low' },
    normal: { color: '#75C5C1', label: 'Normal' },
    important: { color: '#F6BE38', label: 'Important' },
    urgent: { color: '#FF515D', label: 'Urgent' },
    clear: { color: '#9CA3AF', label: 'Clear' },
    medium: { color: '#F6BE38', label: 'Important' },
    high: { color: '#FF515D', label: 'Urgent' },
};

export const MainPage = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading] = useState(false);
    const [currentView, setCurrentView] = useState<'list' | 'grid'>('list');
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [newTaskName, setNewTaskName] = useState('');
    const [taskStatus, setTaskStatus] = useState('To Do');
    const [taskDates, setTaskDates] = useState('');
    const [taskAssignee, setTaskAssignee] = useState('');
    const [taskPriority, setTaskPriority] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [tabData, setTabData] = useState([
        { label: 'To Do', count: (20), data: sampleData, icon: <HiOutlineViewList /> },
        { label: 'In Progress', count: (23), data: sampleData, icon: <HiOutlineViewGrid /> },
        { label: 'Complete', count: (18), data: [], icon: <HiOutlineViewGrid /> },
    ]);

    type ColorStyle = {
        bg: string;
        iconBg: string;
        iconInner: string;
        badgeBg: string;
        badgeColor: string;
    };


    // Filter data based on search term
    const getFilteredData = (data: TodoItem[]) => {
        if (!searchTerm.trim()) return data;

        return data.filter(item =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.date.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.assignee.some(assignee =>
                assignee.name.toLowerCase().includes(searchTerm.toLowerCase())
            )
        );
    };

    const handleSearch = (value: string) => {
        setSearchTerm(value);
    };

    const handleClearSearch = () => {
        setSearchTerm('');
    };

    // Pagination logic
    const getPaginatedData = (data: TodoItem[]) => {
        const filteredData = getFilteredData(data);
        const startIndex = (currentPage - 1) * rowsPerPage;
        const endIndex = startIndex + rowsPerPage;
        return filteredData.slice(startIndex, endIndex);
    };

    const getTotalPages = (data: TodoItem[]) => {
        const filteredData = getFilteredData(data);
        return Math.ceil(filteredData.length / rowsPerPage);
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleRowsPerPageChange = (value: string) => {
        setRowsPerPage(parseInt(value));
        setCurrentPage(1);
    };

    const handleStatusUpdate = (newStatus: string) => {
        // Update the current task's status in the table data
        const updatedData = tabData[activeTab].data.map(item => {
            if (item.id === 'current-task') { // You might want to track the current task ID
                return { ...item, status: newStatus };
            }
            return item;
        });

        // Update the tab data
        const updatedTabData = [...tabData];
        updatedTabData[activeTab].data = updatedData;

        // You could also update a global state or call an API here
        console.log('Status updated to:', newStatus);
    };

    const handleCreateTask = () => {
        if (!newTaskName.trim()) {
            alert('Please enter a task name');
            return;
        }

        // Create new task object
        const newTask: TodoItem = {
            id: `task-${Date.now()}`, // Generate unique ID
            name: newTaskName,
            date: taskDates || new Date().toLocaleDateString('en-GB'),
            assignee: taskAssignee ? [{ name: taskAssignee, count: 1 }] : [],
            priority: taskPriority as 'low' | 'normal' | 'important' | 'urgent' | 'clear' | 'medium' | 'high',
            status: taskStatus,
            description: taskDescription
        };

        // Add to the appropriate tab based on status
        let targetTabIndex = 0; // Default to "To Do"
        if (taskStatus === 'In Progress') targetTabIndex = 1;
        if (taskStatus === 'Complete') targetTabIndex = 2;

        // Update the tab data with new task
        const updatedTabData = [...tabData];
        updatedTabData[targetTabIndex].data = [...updatedTabData[targetTabIndex].data, newTask];

        // Update counts
        updatedTabData[targetTabIndex].count = updatedTabData[targetTabIndex].data.length;

        // Update the state
        setTabData(updatedTabData);

        // Reset form fields
        setNewTaskName('');
        setTaskDates('');
        setTaskAssignee('');
        setTaskPriority('');
        setTaskDescription('');
        setTaskStatus('To Do');

        console.log('New task created:', newTask);
        console.log('Updated tab data:', updatedTabData);
    };

    return (
        <Box bg="white" rounded="lg" shadow="sm" p={6}>
            {/* Header */}
            <Flex justify="space-between" align="center" mb={6}>
                <HStack align="start" gap={1}>
                    <Button variant="subtle" size="sm">
                        <HiArrowLeft size={16} color="#000000" />
                    </Button>
                    <Text fontSize="2xl" fontWeight="bold" color="gray.900">
                        Afdeling Kwaliteit
                    </Text>
                </HStack>

                <HStack gap={3} align="center">
                    {/* Toggle Switch */}
                    <Button variant="subtle" size="sm">
                        <Image src={toggleIcon} alt="calendar" width={24} height={24} />

                    </Button>
                    {/* Filter Button */}
                    <Button variant="subtle" size="sm">
                        <Image src={filterIcon} alt="calendar" width={24} height={24} />
                    </Button>

                    {/* Calendar Button */}
                    <Button variant="subtle" size="sm">
                        <Image src={calendarIcon} alt="calendar" width={24} height={24} />
                    </Button>

                    {/* Export Button */}
                    <Button
                        bg="#41245F"
                        color="white"
                        size="sm"
                        className="hover:bg-opacity-90"
                    >
                        <HiOutlineUpload size={16} />
                        <span className="text-sm font-medium">Export xlsx</span>
                    </Button>

                    {/* Add Task Button */}
                    <Dialog.Root placement="center">
                        <Dialog.Trigger asChild>
                            <Button
                                bg="#75C5C1"
                                color="white"
                                size="sm"
                                className="hover:bg-opacity-90"
                            >
                                <HiPlus size={16} />
                                <span className="text-sm font-medium">Add Task</span>
                            </Button>
                        </Dialog.Trigger>
                        <Portal>
                            <Dialog.Backdrop />
                            <Dialog.Positioner>
                                <Dialog.Content maxWidth="800px" minWidth="800px" height="687px">
                                    <Dialog.Header>
                                        <Dialog.Title ><Input
                                            placeholder="Task Name"
                                            value={newTaskName}
                                            onChange={(e) => setNewTaskName(e.target.value)}
                                            border="none"
                                            fontSize="lg"
                                            marginTop="60px"
                                            fontWeight="bold"
                                            className="border-none"
                                            _focus={{ boxShadow: 'none', border: 'none' }}
                                            _hover={{ border: 'none' }}
                                        /></Dialog.Title>

                                    </Dialog.Header>
                                    <Dialog.Body>
                                        <VStack align="stretch" gap={6} p={6}>
                                            {/* Status */}
                                            <HStack gap="40px" align="center">
                                                <HStack gap={3}>
                                                    <Image src={statusIcon} alt="status" width={20} height={20} />
                                                    <Text color="gray.600" fontWeight="medium">Status</Text>
                                                </HStack>
                                                <StatusDropdown
                                                    value={taskStatus}
                                                    onChange={setTaskStatus}
                                                    onUpdateTableData={handleStatusUpdate}
                                                />
                                            </HStack>

                                            {/* Dates */}
                                            <HStack gap="40px" align="center">
                                                <HStack gap={3}>
                                                    <Image src={DateIcon} alt="status" width={20} height={20} />
                                                    <Text color="gray.600" fontWeight="medium">Dates</Text>
                                                </HStack>
                                                <DatePicker
                                                    value={taskDates}
                                                    onChange={setTaskDates}
                                                    placeholder="00/00/0000"
                                                    width="200px"
                                                />
                                            </HStack>

                                            {/* Assignees */}
                                            <HStack gap="40px" align="center">
                                                <HStack gap={3}>
                                                    <Image src={AssigneeIcon} alt="status" width={20} height={20} />
                                                    <Text color="gray.600" fontWeight="medium">Assignees</Text>
                                                </HStack>
                                                <select
                                                    value={taskAssignee}
                                                    onChange={(e) => setTaskAssignee(e.target.value)}
                                                    style={{
                                                        border: 'none',
                                                        color: '#9CA3AF',
                                                        width: '200px',
                                                        background: 'transparent',
                                                        outline: 'none'
                                                    }}
                                                >
                                                    <option value="">Select Assignee</option>
                                                    <option value="john">John Doe</option>
                                                    <option value="jane">Jane Smith</option>
                                                    <option value="mike">Mike Johnson</option>
                                                </select>
                                            </HStack>

                                            {/* Priority */}
                                            <HStack flexDirection="row" gap="40px" align="center">
                                                <HStack gap={3}>
                                                    <Image src={PriorityIcon} alt="status" width={20} height={20} />
                                                    <Text color="gray.600" fontWeight="medium">Priority</Text>
                                                </HStack>
                                                <PriorityDropdown
                                                    value={taskPriority}
                                                    onChange={setTaskPriority}
                                                    onUpdateTableData={(priority) => console.log('Priority updated to:', priority)}
                                                />
                                            </HStack>

                                            {/* Description */}
                                            <VStack align="stretch" gap={3}>
                                                <HStack gap={3}>
                                                    <Image src={DescriptionIcon} alt="status" width={20} height={20} />
                                                    <Text color="gray.600" fontWeight="medium">Description</Text>
                                                </HStack>
                                                <Textarea
                                                    placeholder="Write something or type"
                                                    width="720px"
                                                    value={taskDescription}
                                                    onChange={(e) => setTaskDescription(e.target.value)}
                                                    border="1px solid #E5E5E5"
                                                    borderRadius="md"
                                                    minH="120px"
                                                    resize="none"
                                                    _focus={{ boxShadow: 'none', border: '1px solid #75C5C1' }}
                                                />
                                            </VStack>
                                        </VStack>
                                    </Dialog.Body>
                                    <Dialog.Footer>
                                        <Dialog.ActionTrigger asChild>
                                            <Button variant="outline">Cancel</Button>
                                        </Dialog.ActionTrigger>
                                        <Button onClick={handleCreateTask}>Create Task</Button>
                                    </Dialog.Footer>
                                    <Dialog.CloseTrigger asChild>
                                        <CloseButton size="sm" />
                                    </Dialog.CloseTrigger>
                                </Dialog.Content>
                            </Dialog.Positioner>
                        </Portal>
                    </Dialog.Root>

                </HStack>
            </Flex>

            {/* Search and View Controls */}
            <VStack gap={4} align="stretch" mb={6}>
                <HStack align="center">
                    <Box className="flex items-center justify-between bg-[#E9F5F7] h-[60px] px-5 py-4 w-full">
                        <div className="w-[300px]">
                            <SearchBar
                                onSearch={handleSearch}
                                onClear={handleClearSearch}
                                defaultValue={searchTerm}
                            />
                        </div>

                        <ViewToggle
                            currentView={currentView}
                            onViewChange={setCurrentView}
                        />
                    </Box>


                </HStack>

                {/* Tabs - Only show in list view */}
                {currentView === 'list' && (
                    <Box bg="#CDD6E933" borderRadius="6px" p={3}>
                        <HStack gap={4}>
                            {tabData.map((tab, index) => {
                                const getTabColors = () => {
                                    const colors: Record<number, { active: ColorStyle; inactive: ColorStyle }> = {
                                        0: { // To Do
                                            active: { bg: "#CFB7E8", iconBg: "white", iconInner: "#D8C9E8", badgeBg: "white", badgeColor: "#333333" },
                                            inactive: { bg: "transparent", iconBg: "#D8C9E8", iconInner: "white", badgeBg: "#F9F3FF", badgeColor: "#666666" }
                                        },
                                        1: { // In Progress
                                            active: { bg: "#F6BE38", iconBg: "white", iconInner: "#F6BE38", badgeBg: "white", badgeColor: "#333333" },
                                            inactive: { bg: "transparent", iconBg: "#FBF4E4", iconInner: "white", badgeBg: "#FBF4E4", badgeColor: "#666666" }
                                        },
                                        2: { // Complete
                                            active: { bg: "#75C5C1", iconBg: "white", iconInner: "#75C5C1", badgeBg: "white", badgeColor: "#333333" },
                                            inactive: { bg: "transparent", iconBg: "#75C5C1", iconInner: "white", badgeBg: "#E9F5F7", badgeColor: "#666666" }
                                        }
                                    };
                                    return activeTab === index ? colors[index].active : colors[index].inactive;
                                };

                                const tabColors = getTabColors();

                                return (
                                    <Button
                                        key={index}
                                        size="sm"
                                        onClick={() => setActiveTab(index)}
                                        bg={tabColors.bg}
                                        color={activeTab === index ? "#333333" : "#666666"}
                                        border={activeTab === index ? "none" : "1px solid #E5E5E5"}
                                        borderRadius="6px"
                                        px={4}
                                        py={2}
                                        _hover={{
                                            bg: activeTab === index ? tabColors.bg : "#F5F5F5"
                                        }}
                                    >
                                        <HStack gap={2}>
                                            <Box
                                                w="8px"
                                                h="8px"
                                                bg={tabColors.iconBg}
                                                borderRadius="2px"
                                                display="flex"
                                                alignItems="center"
                                                justifyContent="center"
                                            >
                                                <Box
                                                    w="4px"
                                                    h="4px"
                                                    bg={tabColors.iconInner}
                                                    borderRadius="1px"
                                                />
                                            </Box>
                                            <Text>{tab.label}</Text>
                                            <Box
                                                bg={tabColors.badgeBg}
                                                color={tabColors.badgeColor}
                                                px={2}
                                                py={1}
                                                borderRadius="full"
                                                fontSize="xs"
                                                fontWeight="medium"
                                            >
                                                ({tab.count})
                                            </Box>
                                        </HStack>
                                    </Button>
                                );
                            })}
                        </HStack>
                    </Box>

                )}
            </VStack>

            {/* Content - List or Card View */}
            <Box>
                {isLoading ? (
                    <TableLoadingSkeleton rows={5} columns={5} />
                ) : currentView === 'list' ? (
                    // List View (Table)
                    getFilteredData(tabData[activeTab].data).length === 0 ? (
                        <EmptyTable onAdd={() => console.log('Add new task')} />
                    ) : (
                        <Box overflowX="auto">
                            <Box as="table" width="100%" border="1px solid" borderColor="gray.200" rounded="md">
                                {/* Table Header */}
                                <Box as="thead" bg="gray.50" borderBottom="1px solid #CDD6E999" >
                                    <Box as="tr">
                                        <Box as="th" p={3} textAlign="left" fontWeight="medium" color="gray.600" borderRight="1px solid #CDD6E999">
                                            Name
                                        </Box>
                                        <Box as="th" p={3} textAlign="left" fontWeight="medium" color="gray.600" borderRight="1px solid #CDD6E999">
                                            Date
                                        </Box>
                                        <Box as="th" p={3} textAlign="left" fontWeight="medium" color="gray.600" borderRight="1px solid #CDD6E999">
                                            Assignee
                                        </Box>
                                        <Box as="th" p={3} textAlign="left" fontWeight="medium" color="gray.600" borderRight="1px solid #CDD6E999">
                                            Priority
                                        </Box>
                                        <Box as="th" p={3} width="50px" borderRight="1px solid #CDD6E999"></Box>
                                    </Box>
                                </Box>

                                {/* Table Body */}
                                <Box as="tbody">
                                    {getPaginatedData(tabData[activeTab].data).map((item) => (
                                        <Box
                                            as="tr"
                                            key={item.id}
                                            _hover={{ bg: '#CDD6E933' }}
                                            borderBottom="1px solid"
                                            borderColor="#CDD6E999"
                                        >
                                            <Box as="td" p={3}>
                                                <Text fontWeight="medium" color="#464B50">
                                                    {item.name}
                                                </Text>
                                            </Box>
                                            <Box as="td" p={3}>
                                                <Text fontSize="sm" color="#464B50">
                                                    {item.date}
                                                </Text>
                                            </Box>
                                            <Box as="td" p={3}>
                                                <HStack gap={2}>
                                                    {item.assignee.map((assignee, index) => (
                                                        <HStack key={index} gap={1}>
                                                            <Box
                                                                w="24px"
                                                                h="24px"
                                                                bg="gray.300"
                                                                rounded="full"
                                                                display="flex"
                                                                alignItems="center"
                                                                justifyContent="center"
                                                                fontSize="xs"
                                                                fontWeight="bold"
                                                            >
                                                                {assignee.name.charAt(0)}
                                                            </Box>
                                                            {assignee.count && (
                                                                <Badge
                                                                    size="xs"
                                                                    colorScheme="blue"
                                                                    borderRadius="full"
                                                                    minW="16px"
                                                                    h="16px"
                                                                    fontSize="xs"
                                                                >
                                                                    {assignee.count}
                                                                </Badge>
                                                            )}
                                                        </HStack>
                                                    ))}
                                                </HStack>
                                            </Box>
                                            <Box as="td" p={3}>
                                                <HStack gap={2}>
                                                    <Flag
                                                        size={12}
                                                        color={priorityColors[item.priority].color}
                                                    />
                                                    <Text fontSize="sm" color="gray.600">
                                                        {priorityColors[item.priority].label}
                                                    </Text>
                                                </HStack>
                                            </Box>
                                            <Box as="td" p={3}>
                                                <IconButton
                                                    aria-label="More options"
                                                    variant="ghost"
                                                    size="sm"
                                                >
                                                    <Box display="flex" flexDirection="row" gap="1px">
                                                        <Box w="3px" h="3px" bg="gray.600" borderRadius="full" />
                                                        <Box w="3px" h="3px" bg="gray.600" borderRadius="full" />
                                                        <Box w="3px" h="3px" bg="gray.600" borderRadius="full" />
                                                    </Box>
                                                </IconButton>
                                            </Box>
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </Box>
                    )
                ) : (
                    // Card View (Kanban Board)
                    <KanbanBoard
                        tasks={{
                            todo: getFilteredData(tabData[0].data),
                            inProgress: getFilteredData(tabData[1].data),
                            complete: getFilteredData(tabData[2].data)
                        }}
                        onMoreOptions={(taskId) => console.log('More options for task:', taskId)}
                        onAddTask={(column) => console.log('Add task to column:', column)}
                    />
                )}
            </Box>

            {/* Pagination - Only show in list view */}
            {currentView === 'list' && (
                <Flex justify="space-between" align="center" mt={6}>
                    <HStack gap={2}>
                        <Button
                            variant="subtle"
                            size="xs"
                            onClick={() => handlePageChange(1)}
                            disabled={currentPage === 1}
                        >
                            &lt;&lt;
                        </Button>
                        <Button
                            size="xs"
                            bg="white"
                            color="#75C5C1"
                            borderColor="#75C5C1"
                            border="1px solid"
                            borderRadius="full"
                            _hover={{ bg: "#75C5C1", color: "white" }}
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            &lt;
                        </Button>

                        {/* Dynamic page numbers */}
                        {Array.from({ length: Math.min(5, getTotalPages(tabData[activeTab].data)) }, (_, i) => {
                            const pageNum = Math.max(1, currentPage - 2) + i;
                            const totalPages = getTotalPages(tabData[activeTab].data);
                            if (pageNum > totalPages) return null;

                            return (
                                <Button
                                    key={pageNum}
                                    size="xs"
                                    bg={currentPage === pageNum ? "#75C5C1" : "white"}
                                    color={currentPage === pageNum ? "white" : "#75C5C1"}
                                    borderColor="#75C5C1"
                                    border="1px solid"
                                    borderRadius="full"
                                    _hover={{ bg: "#75C5C1", color: "white" }}
                                    onClick={() => handlePageChange(pageNum)}
                                >
                                    {pageNum}
                                </Button>
                            );
                        })}

                        {getTotalPages(tabData[activeTab].data) > 5 && currentPage < getTotalPages(tabData[activeTab].data) - 2 && (
                            <Text fontSize="sm" color="gray.500">...</Text>
                        )}

                        {getTotalPages(tabData[activeTab].data) > 5 && currentPage < getTotalPages(tabData[activeTab].data) - 1 && (
                            <Button
                                size="xs"
                                bg="white"
                                color="#75C5C1"
                                borderColor="#75C5C1"
                                border="1px solid"
                                borderRadius="full"
                                _hover={{ bg: "#75C5C1", color: "white" }}
                                onClick={() => handlePageChange(getTotalPages(tabData[activeTab].data))}
                            >
                                {getTotalPages(tabData[activeTab].data)}
                            </Button>
                        )}

                        <Button
                            variant="subtle"
                            size="xs"
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage >= getTotalPages(tabData[activeTab].data)}
                        >
                            &gt;
                        </Button>
                        <Button
                            variant="subtle"
                            size="xs"
                            onClick={() => handlePageChange(getTotalPages(tabData[activeTab].data))}
                            disabled={currentPage >= getTotalPages(tabData[activeTab].data)}
                        >
                            &gt;&gt;
                        </Button>
                    </HStack>

                    <HStack gap={1}>
                        <Text fontSize="sm" color="#1A1C1E" fontWeight="bold">Rows Per page:</Text>
                        <select
                            style={{ width: '86px', padding: '8px 12px 8px 12px', border: '1px solid #75C5C1', borderRadius: '20px', fontSize: '12px' }}
                            value={rowsPerPage}
                            onChange={(e) => handleRowsPerPageChange(e.target.value)}
                        >
                            <option value="10">10</option>
                            <option value="25">25</option>
                            <option value="50">50</option>
                            <option value="100">100</option>
                        </select>
                    </HStack>
                </Flex>
            )}
        </Box>
    );
};