import { Box, Typography, Grid, Card, CardContent } from "@mui/material";
import Sidebar from "../components/Sidebar";
import styles from "./Dashboard.module.scss";

const Dashboard = () => {
  return (
    <Box sx={{ display: "flex" }}>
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
        className={styles.dashboardMainBox}
      >
        <Typography variant="h6" sx={{ mb: 2, textAlign: "left" }}>
          Dashboard
        </Typography>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Card sx={{ backgroundColor: "white" }}>
              <CardContent>
                <Typography color="black" gutterBottom>
                  Total Tasks
                </Typography>
                <Typography variant="h5">12</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Card sx={{ backgroundColor: "white" }}>
              <CardContent>
                <Typography color="black" gutterBottom>
                  Completed
                </Typography>
                <Typography variant="h5">8</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Card sx={{ backgroundColor: "white" }}>
              <CardContent>
                <Typography color="black" gutterBottom>
                  In Progress
                </Typography>
                <Typography variant="h5">3</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Card sx={{ backgroundColor: "white" }}>
              <CardContent>
                <Typography color="black" gutterBottom>
                  Pending
                </Typography>
                <Typography variant="h5">1</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Dashboard;
