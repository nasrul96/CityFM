import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  Avatar,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import styles from "./Login.module.scss";

const mockUser = {
  username: "admin",
  password: "Admin@123",
  displayName: "Admin User",
  avatarUrl: "https://via.placeholder.com/150",
};

const LoginSchema = Yup.object().shape({
  username: Yup.string().required("Username is required"),
  password: Yup.string().required("Password is required"),
});

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (values: any) => {
    const { username, password } = values;

    setTimeout(() => {
      if (username === mockUser.username && password === mockUser.password) {
        localStorage.setItem("user", JSON.stringify(mockUser));
        toast.success("Login successful");
        navigate("/dashboard");
      } else {
        toast.error("Invalid username or password");
      }
    }, 500);
  };

  return (
    <Box className={styles.loginPage}>
      <Container maxWidth="sm">
        <Box className={styles.loginContainer}>
          <Paper className={styles.loginCard}>
            <Box className={styles.header}>
              <Avatar className={styles.avatar}>
                <LockOutlinedIcon />
              </Avatar>
              <Typography variant="h5" className={styles.title}>
                Login
              </Typography>
              <Typography className={styles.subtitle}>
                Please sign in to continue
              </Typography>
            </Box>

            <Formik
              initialValues={{ username: "", password: "" }}
              validationSchema={LoginSchema}
              onSubmit={handleLogin}
            >
              {({
                values,
                handleChange,
                touched,
                errors,
                handleSubmit,
              }) => (
                <Form onSubmit={handleSubmit} className={styles.form}>
                  <TextField
                    fullWidth
                    label="Username"
                    name="username"
                    margin="normal"
                    value={values.username}
                    onChange={handleChange}
                    error={touched.username && Boolean(errors.username)}
                    helperText={touched.username && errors.username}
                  />

                  <TextField
                    fullWidth
                    label="Password"
                    name="password"
                    type="password"
                    margin="normal"
                    value={values.password}
                    onChange={handleChange}
                    error={touched.password && Boolean(errors.password)}
                    helperText={touched.password && errors.password}
                  />

                  <Button
                    fullWidth
                    variant="contained"
                    type="submit"
                    className={styles.loginButton}
                  >
                    Login
                  </Button>
                </Form>
              )}
            </Formik>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};

export default Login;