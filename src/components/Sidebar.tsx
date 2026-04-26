import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  ListItemIcon,
} from "@mui/material";
import DashboardCustomizeOutlinedIcon from "@mui/icons-material/DashboardCustomizeOutlined";
import SplitscreenOutlinedIcon from "@mui/icons-material/SplitscreenOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./Sidebar.module.scss";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const drawer = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Typography variant="body1" sx={{ p: 2, borderBottom: "1px solid #ddd" }}>
        TMP
      </Typography>

      <List className={styles.sidebarList} sx={{ flexGrow: 1 }}>
        <ListItemButton
          onClick={() => navigate("/dashboard")}
          selected={location.pathname === "/dashboard"}
        >
          <ListItemIcon sx={{ color: "text.primary" }}>
            <DashboardCustomizeOutlinedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary="Dashboard"
            sx={{ "& .MuiTypography-root": { fontSize: "14px" } }}
          />{" "}
        </ListItemButton>

        <ListItemButton
          onClick={() => navigate("/tasks")}
          selected={location.pathname.startsWith("/tasks")}
        >
          <ListItemIcon sx={{ color: "text.primary" }}>
            <SplitscreenOutlinedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary="Tasks"
            sx={{ "& .MuiTypography-root": { fontSize: "14px" } }}
          />{" "}
        </ListItemButton>
      </List>

      <ListItemButton
        onClick={handleLogout}
        sx={{ borderTop: "1px solid #ddd" }}
      >
        <ListItemIcon sx={{ color: "text.primary" }}>
          <LogoutIcon fontSize="small" />
        </ListItemIcon>
        <ListItemText
          primary="Logout"
          sx={{ "& .MuiTypography-root": { fontSize: "14px" } }}
        />
      </ListItemButton>
    </Box>
  );

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: "18%",
        display: { xs: "none", sm: "block" },
        "& .MuiDrawer-paper": {
          width: "18%",
          backgroundColor: "white",
          height: "100vh",
        },
      }}
      open
    >
      {drawer}
    </Drawer>
  );
};

export default Sidebar;
