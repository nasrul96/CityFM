import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  MenuItem,
} from "@mui/material";
import { toast } from "react-toastify";
import styles from "./TaskForm.module.scss";

const TaskForm = ({
  isModal,
  isEdit: propIsEdit,
  taskId,
  onClose,
  onSave,
}: {
  isModal?: boolean;
  isEdit?: boolean;
  taskId?: number;
  onClose?: () => void;
  onSave?: (task: any) => void;
}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentIsEdit = propIsEdit ?? !!id;
  const currentId = taskId ?? id;
  const today = new Date().toISOString().split("T")[0];

  const [initialValues, setInitialValues] = React.useState({
    name: "",
    status: "Pending",
    assignedTo: "",
    priority: "Medium",
    description: "",
    imageUrl: "",
    dueDate: today,
  });

  useEffect(() => {
    if (currentIsEdit) {
      const stored = localStorage.getItem("tasks");
      const tasks = stored ? JSON.parse(stored) : [];
      const task = tasks.find((t: any) => t.id === Number(currentId));
      if (task) {
        setInitialValues({
          name: task.name || "",
          status: task.status || "Pending",
          assignedTo: task.assignedTo || "",
          priority: task.priority || "Medium",
          description: task.description || "",
          imageUrl: task.imageUrl || "",
          dueDate: task.dueDate || task.details?.dueDate || today,
        });
      }
    }
  }, [currentId, currentIsEdit, today]);

  const validationSchema = Yup.object({
    name: Yup.string().required("Required"),
    assignedTo: Yup.string().required("Required"),
    description: Yup.string().required("Required"),
  });

  const handleSubmit = (values: any) => {
    const stored = localStorage.getItem("tasks");
    const tasks = stored ? JSON.parse(stored) : [];
    let savedTask;

    if (currentIsEdit) {
      const updatedTasks = tasks.map((t: any) =>
        t.id === Number(currentId)
          ? {
              ...t,
              ...values,
              details: {
                ...t.details,
                dueDate: values.dueDate || today,
              },
            }
          : t,
      );
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      savedTask = updatedTasks.find((t: any) => t.id === Number(currentId));
    } else {
      const newTask = {
        ...values,
        id: Date.now(),
        avatarUrl: "",
        imageUrl: values.imageUrl || "https://via.placeholder.com/300x200",
        details: {
          createdDate: today,
          dueDate: values.dueDate || today,
          notes: "",
        },
      };
      localStorage.setItem("tasks", JSON.stringify([...tasks, newTask]));
      savedTask = newTask;
    }

    toast.success(currentIsEdit ? "Task updated!" : "Task created!");
    if (isModal && onSave) {
      onSave(savedTask);
    } else {
      navigate("/tasks");
    }
  };

  return (
    <Box
      sx={{ maxWidth: 600, mx: "auto", mt: isModal ? 0 : 4 }}
      className={styles.taskFormWrapper}
    >
      {!isModal && (
        <Button
          variant="outlined"
          onClick={() => navigate("/tasks")}
          sx={{ mb: 2, textTransform: "capitalize" }}
        >
          Back to Tasks
        </Button>
      )}

      {!isModal && (
        <Box sx={{ p: 3 }}>
          <Typography variant="h5" sx={{ mb: 2 }} className={styles.title}>
            {currentIsEdit ? "Edit Task" : "Add New Task"}
          </Typography>
        </Box>
      )}

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize={true}
      >
        {({ errors, touched }) => (
          <Form className={styles.taskForm}>
            {isModal ? (
              <Box sx={{ p: 3 }}>
                <Field
                  as={TextField}
                  name="name"
                  label="Task Name"
                  fullWidth
                  margin="normal"
                  error={touched.name && !!errors.name}
                  helperText={touched.name && errors.name}
                />
                <Field
                  as={TextField}
                  name="status"
                  label="Status"
                  select
                  fullWidth
                  margin="normal"
                  SelectProps={{
                    MenuProps: {
                      PaperProps: {
                        className: styles.dropdownMenu,
                      },
                    },
                  }}
                >
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="In Progress">In Progress</MenuItem>
                  <MenuItem value="Completed">Completed</MenuItem>
                </Field>
                <Field
                  as={TextField}
                  name="assignedTo"
                  label="Assigned To"
                  select
                  fullWidth
                  margin="normal"
                  error={touched.assignedTo && !!errors.assignedTo}
                  helperText={touched.assignedTo && errors.assignedTo}
                  SelectProps={{
                    MenuProps: {
                      PaperProps: {
                        className: styles.dropdownMenu,
                      },
                    },
                  }}
                >
                  <MenuItem value="John Doe">John Doe</MenuItem>
                  <MenuItem value="Jane Smith">Jane Smith</MenuItem>
                  <MenuItem value="Alice Johnson">Alice Johnson</MenuItem>
                </Field>
                <Field
                  as={TextField}
                  name="priority"
                  label="Priority"
                  select
                  fullWidth
                  margin="normal"
                  SelectProps={{
                    MenuProps: {
                      PaperProps: {
                        className: styles.dropdownMenu,
                      },
                    },
                  }}
                >
                  <MenuItem value="Low">Low</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                </Field>
                <Field
                  as={TextField}
                  name="description"
                  label="Description"
                  fullWidth
                  multiline
                  rows={3}
                  margin="normal"
                  error={touched.description && !!errors.description}
                  helperText={touched.description && errors.description}
                />
                <Field
                  as={TextField}
                  name="imageUrl"
                  label="Image URL"
                  fullWidth
                  margin="normal"
                />
                <Field
                  as={TextField}
                  name="dueDate"
                  label="Due Date"
                  type="date"
                  fullWidth
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                />
                <Box sx={{ mt: 2 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{
                      mr: 1,
                      backgroundColor: "#81bc03",
                      color: "white",
                      textTransform: "capitalize",
                      "&:hover": { backgroundColor: "#6fa002" },
                    }}
                  >
                    {currentIsEdit ? "Update" : "Create"}
                  </Button>
                  <Button
                    onClick={
                      isModal && onClose ? onClose : () => navigate("/tasks")
                    }
                    sx={{ textTransform: "capitalize" }}
                  >
                    Cancel
                  </Button>
                </Box>
              </Box>
            ) : (
              <Paper sx={{ p: 3 }}>
                <Field
                  as={TextField}
                  name="name"
                  label="Task Name"
                  fullWidth
                  margin="normal"
                  error={touched.name && !!errors.name}
                  helperText={touched.name && errors.name}
                />
                <Field
                  as={TextField}
                  name="status"
                  label="Status"
                  select
                  fullWidth
                  margin="normal"
                  SelectProps={{
                    MenuProps: {
                      PaperProps: {
                        className: styles.dropdownMenu,
                      },
                    },
                  }}
                >
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="In Progress">In Progress</MenuItem>
                  <MenuItem value="Completed">Completed</MenuItem>
                </Field>
                <Field
                  as={TextField}
                  name="assignedTo"
                  label="Assigned To"
                  select
                  fullWidth
                  margin="normal"
                  error={touched.assignedTo && !!errors.assignedTo}
                  helperText={touched.assignedTo && errors.assignedTo}
                  SelectProps={{
                    MenuProps: {
                      PaperProps: {
                        className: styles.dropdownMenu,
                      },
                    },
                  }}
                >
                  <MenuItem value="John Doe">John Doe</MenuItem>
                  <MenuItem value="Jane Smith">Jane Smith</MenuItem>
                  <MenuItem value="Alice Johnson">Alice Johnson</MenuItem>
                </Field>
                <Field
                  as={TextField}
                  name="priority"
                  label="Priority"
                  select
                  fullWidth
                  margin="normal"
                  SelectProps={{
                    MenuProps: {
                      PaperProps: {
                        className: styles.dropdownMenu,
                      },
                    },
                  }}
                >
                  <MenuItem value="Low">Low</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                </Field>
                <Field
                  as={TextField}
                  name="description"
                  label="Description"
                  fullWidth
                  multiline
                  rows={3}
                  margin="normal"
                  error={touched.description && !!errors.description}
                  helperText={touched.description && errors.description}
                />
                <Field
                  as={TextField}
                  name="imageUrl"
                  label="Image URL"
                  fullWidth
                  margin="normal"
                />
                <Field
                  as={TextField}
                  name="dueDate"
                  label="Due Date"
                  type="date"
                  fullWidth
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                />
                <Box sx={{ mt: 2 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{
                      mr: 1,
                      backgroundColor: "#81bc03",
                      color: "white",
                      textTransform: "capitalize",
                      "&:hover": { backgroundColor: "#6fa002" },
                    }}
                  >
                    {currentIsEdit ? "Update" : "Create"}
                  </Button>
                  <Button
                    onClick={
                      isModal && onClose ? onClose : () => navigate("/tasks")
                    }
                    sx={{ textTransform: "capitalize" }}
                  >
                    Cancel
                  </Button>
                </Box>
              </Paper>
            )}
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default TaskForm;