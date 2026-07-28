import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Link,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import "./login.css";
import { logIn } from "../../Redux/user/userAction";
import { BrandLogo, currentProduct } from "../../brand";
import { dashboardRoute } from "../../Constant/componentConstants";
import PasswordField from "../../Components/Shared/PasswordField/PasswordField";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const data = useSelector((state) => state.userValidation);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError("Enter your email and password to continue.");
      return;
    }
    setLoading(true);
    setError("");
    dispatch(logIn(formData));
  };

  useEffect(() => {
    if (data.error) {
      setError(data.error);
      setLoading(false);
    } else if (data.token) {
      setLoading(false);
      navigate(dashboardRoute);
    }
  }, [data, navigate]);

  return (
    <div className="login-main">
      <Box className="login-panel">
        <BrandLogo product="novaflow" size={40} />
        <Typography sx={{ mt: 3, mb: 1, fontWeight: 800 }} variant="h4">
          Welcome back
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Sign in to your {currentProduct.name} workspace.
        </Typography>
        <Box
          component="form"
          className="login-form"
          onSubmit={handleFormSubmit}
          noValidate
        >
          <TextField
            fullWidth
            required
            type="email"
            label="Email"
            placeholder="you@company.com"
            value={formData.email}
            onChange={(e) => {
              setFormData({
                ...formData,
                email: e.currentTarget.value,
              });
            }}
          />
          <PasswordField
            label="Password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={(e) => {
              setError("");
              setFormData({
                ...formData,
                password: e.currentTarget.value,
              });
            }}
          />
          <Button
            type="submit"
            fullWidth
            color="primary"
            variant="contained"
            disabled={loading}
            sx={{ py: 1.3 }}
          >
            {loading ? <CircularProgress size={22} color="inherit" /> : "Sign in"}
          </Button>
          {error && <Alert severity="error">{error}</Alert>}
        </Box>
        <Typography color="text.secondary" sx={{ mt: 3, textAlign: "center" }}>
          Forgot your password?{" "}
          <Link component={RouterLink} to="/forgot/password">
            Reset password
          </Link>
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1.5, textAlign: "center" }}>
          Need an account?{" "}
          <Link component={RouterLink} to="/register">
            Request access
          </Link>
        </Typography>
      </Box>
    </div>
  );
};

export default Login;
