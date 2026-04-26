import AddTaskOutlinedIcon from "@mui/icons-material/AddTaskOutlined";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { tasks as initialTasks } from "../data/tasks";
import TaskDetail from "./TaskDetail";
import TaskForm from "./TaskForm";
import styles from "./TaskList.module.scss";

interface Task {
  id: number;
  name: string;
  status: string;
  assignedTo: string;
  avatarUrl: string;
  priority: string;
  description: string;
  imageUrl: string;
  details: {
    createdDate: string;
    dueDate: string;
    notes: string;
  };
}

const TaskList = () => {
  const [taskData, setTaskData] = useState<Task[]>(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : initialTasks;
  });
  const [search, setSearch] = useState("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const handleMenuClick = (
    event: React.MouseEvent<HTMLElement>,
    taskId: number,
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedTaskId(taskId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleView = () => {
    if (selectedTaskId) {
      setViewModalOpen(true);
    }
    setAnchorEl(null);
  };

  const handleEdit = () => {
    if (selectedTaskId) {
      setEditModalOpen(true);
    }
    setAnchorEl(null);
  };

  const handleCloseViewModal = () => {
    setViewModalOpen(false);
    setSelectedTaskId(null);
  };

  const handleCloseCreateModal = () => {
    setCreateModalOpen(false);
  };

  const handleCloseEditModal = () => {
    setEditModalOpen(false);
    setSelectedTaskId(null);
  };

  const getStatusChipProps = (status: string) => {
    switch (status) {
      case "Pending":
        return {
          sx: {
            backgroundColor: "#fff3cd",
            color: "#856404",
            fontWeight: 500,
          },
        };
      case "In Progress":
        return {
          sx: {
            backgroundColor: "#cce5ff",
            color: "#004085",
            fontWeight: 500,
          },
        };
      case "Completed":
        return {
          sx: {
            backgroundColor: "#d4edda",
            color: "#155724",
            fontWeight: 500,
          },
        };
      default:
        return {
          sx: {
            backgroundColor: "#f8f9fa",
            color: "#6c757d",
            fontWeight: 500,
          },
        };
    }
  };

  const filteredTasks = taskData.filter((task: Task) =>
    task.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSort = () => {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newOrder);
    const sorted = [...taskData].sort((a, b) => {
      if (newOrder === "asc") {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });
    setTaskData(sorted);
  };

  return (
    <Box sx={{ display: "flex" }} className={styles.taskListWrapper}>
      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 0,
          backgroundColor: "#fbfbfb",
          minHeight: "100vh",
        }}
      >
        <Typography variant="h6" sx={{ mb: 2, textAlign: "left" }}>
          Task List
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <TextField
            label="Search Task"
            variant="outlined"
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "#515151" },
                "&:hover fieldset": { borderColor: "#515151" },
                "&.Mui-focused fieldset": { borderColor: "#515151" },
              },
            }}
          />

          <Button
            variant="contained"
            onClick={() => setCreateModalOpen(true)}
            sx={{
              textTransform: "none",
              backgroundColor: "#81bc03",
              color: "white",
              "&:hover": { backgroundColor: "#6fa002" },
              fontSize: "14px",
            }}
            startIcon={<AddTaskOutlinedIcon />}
          >
            Add Task
          </Button>
        </Box>

        <TableContainer
          component={Paper}
          sx={{ backgroundColor: "white", borderRadius: 2 }}
        >
          <Table
            sx={{
              border: `1px solid #f2f2f2`,
              "& .MuiTableCell-root": { fontSize: "14px" },
            }}
          >
            <TableHead>
              <TableRow sx={{ borderBottom: `2px solid #f2f2f2` }}>
                <TableCell sx={{ cursor: "pointer" }} onClick={handleSort}>
                  Task Name
                </TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Assigned To</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredTasks.map((task: Task) => (
                <TableRow
                  key={task.id}
                  sx={{ borderBottom: `1px solid #f2f2f2` }}
                >
                  <TableCell>{task.name}</TableCell>
                  <TableCell>
                    <Chip
                      label={task.status}
                      size="small"
                      {...getStatusChipProps(task.status)}
                    />
                  </TableCell>
                  <TableCell>{task.description}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Avatar
                        sx={{
                          width: 26,
                          height: 26,
                          mr: 1,
                          fontSize: "14px",
                          color: "white",
                          backgroundColor: "#6c757d",
                        }}
                      >
                        {task.assignedTo
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </Avatar>
                      {task.assignedTo}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <IconButton
                      size="small"
                      onClick={(event) => handleMenuClick(event, task.id)}
                      sx={{ color: "#002f87" }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}

              {filteredTasks.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No tasks found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          sx={{
            fontSize: "14px",
            "& .MuiPaper-root": {
              backgroundColor: "white",
            },
            "& .MuiMenuItem-root": {
              fontSize: "14px",
              "&:hover": {
                backgroundColor: "#f2f2f2",
              },
            },
          }}
        >
          <MenuItem onClick={handleView}>View</MenuItem>
          <MenuItem onClick={handleEdit}>Edit</MenuItem>
        </Menu>

        <Dialog
          open={viewModalOpen}
          onClose={handleCloseViewModal}
          maxWidth="md"
          fullWidth
          sx={{
            "& .MuiDialog-paper": {
              backgroundColor: "#fbfbfb",
              border: `1px solid #f2f2f2`,
              borderRadius: 2,
            },
          }}
        >
          <DialogContent sx={{ p: 0 }}>
            {selectedTaskId !== null && (
              <TaskDetail
                taskId={selectedTaskId}
                onClose={handleCloseViewModal}
              />
            )}
          </DialogContent>
        </Dialog>

        <Dialog
          open={createModalOpen}
          onClose={handleCloseCreateModal}
          maxWidth="md"
          fullWidth
          sx={{
            "& .MuiDialog-paper": {
              backgroundColor: "#fbfbfb",
              border: `1px solid #f2f2f2`,
              borderRadius: 2,
            },
          }}
        >
          <DialogTitle style={{ color: "#002f87" }}>Add New Task</DialogTitle>
          <DialogContent>
            <TaskForm
              isModal
              onClose={handleCloseCreateModal}
              onSave={(newTask) => {
                setTaskData((prev) => [...prev, newTask]);
                setCreateModalOpen(false);
              }}
            />
          </DialogContent>
        </Dialog>

        <Dialog
          open={editModalOpen}
          onClose={handleCloseEditModal}
          maxWidth="md"
          fullWidth
          sx={{
            "& .MuiDialog-paper": {
              backgroundColor: "#fbfbfb",
              border: `1px solid #f2f2f2`,
              borderRadius: 2,
            },
          }}
        >
          <DialogTitle style={{ color: "#002f87" }}>Edit Task</DialogTitle>
          <DialogContent>
            {selectedTaskId !== null && (
              <TaskForm
                isModal
                isEdit
                taskId={selectedTaskId}
                onClose={handleCloseEditModal}
                onSave={(updatedTask) => {
                  setTaskData((prev) =>
                    prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)),
                  );
                  setEditModalOpen(false);
                  setSelectedTaskId(null);
                }}
              />
            )}
          </DialogContent>
        </Dialog>
      </Box>
    </Box>
  );
};

export default TaskList;