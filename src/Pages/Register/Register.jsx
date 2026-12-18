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
import { Link as RouterLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { BrandLogo } from "../../brand";
import { createAccessRequest } from "../../Redux/accessRequest/accessRequestAction";
import {
  SET_CREATED_ACCESS_REQUEST,
  SET_CREATE_ACCESS_REQUEST_ERROR,
} from "../../Constant/reducerConstants";
import "../Login/login.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const { created, error: reduxError } = useSelector(
    (state) => state.accessRequestData
  );

  useEffect(() => {
    dispatch({ type: SET_CREATED_ACCESS_REQUEST, payload: { request: null } });
    dispatch({ type: SET_CREATE_ACCESS_REQUEST_ERROR, payload: { error: "" } });
  }, [dispatch]);

  useEffect(() => {
    if (!loading) return;
    if (reduxError) {
      setError(reduxError);
      setLoading(false);
      return;
    }
    if (created) {
      setSubmitted(true);
      setLoading(false);
    }
  }, [loading, reduxError, created]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.organization) {
      setError("Fill in your name, work email, and organization.");
      return;
    }
    setError("");
    setLoading(true);
    dispatch(createAccessRequest(formData));
  };

  return (
    <div className="login-main">
      <Box className="login-panel">
        <BrandLogo product="stock" size={40} />
        <Typography sx={{ mt: 3, mb: 1, fontWeight: 800 }} variant="h4">
          Request access
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Sparquill Stock accounts are provisioned by your organization administrator.
          Share your details and we will route the request through Sparquill.
        </Typography>
        {submitted ? (
          <Alert severity="success" sx={{ mb: 2 }}>
            Thanks, {formData.name}. Your access request for{" "}
            {formData.organization} has been recorded. Check your inbox for a
            Sparquill Stock confirmation email. An administrator will create your
            account and send sign-in details when approved.
          </Alert>
        ) : (
          <Box
            component="form"
            className="login-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <TextField
              fullWidth
              required
              label="Full name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.currentTarget.value })
              }
            />
            <TextField
              fullWidth
              required
              type="email"
              label="Work email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.currentTarget.value })
              }
            />
            <TextField
              fullWidth
              required
              label="Organization"
              value={formData.organization}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  organization: e.currentTarget.value,
                })
              }
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ py: 1.3 }}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={22} color="inherit" />
              ) : (
                "Submit request"
              )}
            </Button>
            {error && <Alert severity="error">{error}</Alert>}
          </Box>
        )}
        <Typography color="text.secondary" sx={{ mt: 3, textAlign: "center" }}>
          Already have an account?{" "}
          <Link component={RouterLink} to="/login">
            Sign in
          </Link>
        </Typography>
      </Box>
    </div>
  );
};

export default Register;
