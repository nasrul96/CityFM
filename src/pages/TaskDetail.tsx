import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Typography,
} from "@mui/material";
import { useParams } from "react-router-dom";
import { tasks as initialTasks } from "../data/tasks";
import styles from "./TaskDetail.module.scss";

const TaskDetail = ({
  taskId,
  onClose,
}: {
  taskId?: number;
  onClose?: () => void;
}) => {
  const { id } = useParams();
  const currentId = taskId || Number(id);

  const stored = localStorage.getItem("tasks");
  const allTasks = stored ? JSON.parse(stored) : initialTasks;

  const task = allTasks.find((t: any) => t.id === currentId);

  if (!task) {
    return <Typography>Task not found</Typography>;
  }

  return (
    <Box className={styles.taskDetailWrapper}>
      <Typography variant="h4" className={styles.title}>
        Task Detail
      </Typography>

      <Card className={styles.card}>
        <Box className={styles.imageWrapper}>
          <CardMedia
            component="img"
            image={task.imageUrl}
            alt={task.name}
            className={styles.cardMedia}
          />
        </Box>

        <CardContent className={styles.cardContent}>
          <Typography variant="h5" className={styles.taskName}>
            {task.name}
          </Typography>

          <Box className={styles.chipWrapper}>
            <Chip label={task.status} className={styles.statusChip} />
            <Chip
              label={task.priority}
              color="primary"
              className={styles.priorityChip}
            />
          </Box>

          <Typography className={styles.description}>
            {task.description}
          </Typography>
        </CardContent>
      </Card>

      <Accordion defaultExpanded className={styles.accordion}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          className={styles.accordionSummary}
        >
          <Typography className={styles.accordionTitle}>Task Details</Typography>
        </AccordionSummary>

        <AccordionDetails className={styles.accordionDetails}>
          <Typography className={styles.detailText}>
            Created Date: {task.details.createdDate}
          </Typography>
          <Typography className={styles.detailText}>
            Due Date: {task.details.dueDate}
          </Typography>
          <Typography className={styles.detailText}>
            Assigned To: {task.assignedTo}
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion className={styles.accordion}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          className={styles.accordionSummary}
        >
          <Typography className={styles.accordionTitle}>
            Additional Notes
          </Typography>
        </AccordionSummary>

        <AccordionDetails className={styles.accordionDetails}>
          <Typography className={styles.detailText}>
            {task.details.notes}
          </Typography>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default TaskDetail;