import {
  Alert,
  Box,
  Button,
  Link,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { BrandLogo } from "../../brand";
import { generateOtp, updatePassword } from "../../Redux/user/userAction";
import PasswordField from "../../Components/Shared/PasswordField/PasswordField";
import "../Login/login.css";

const ForgotPassword = () => {
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [waiting, setWaiting] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { error: reduxError, otpMessage } = useSelector(
    (state) => state.userValidation
  );

  useEffect(() => {
    if (!waiting) return;
    if (reduxError) {
      setError(reduxError);
      setWaiting(false);
      return;
    }
    if (step === 0 && otpMessage) {
      setInfo(otpMessage);
      setStep(1);
      setWaiting(false);
    }
    if (step === 2 && otpMessage && otpMessage.includes("Password updated")) {
      setWaiting(false);
      navigate("/login");
    }
  }, [waiting, reduxError, otpMessage, step, navigate]);

  const handleClick = () => {
    setError("");
    if (step === 0) {
      if (!formData.email) {
        setError("Enter the email connected to your Sparquill Stock account.");
        return;
      }
      setWaiting(true);
      dispatch(generateOtp({ email: formData.email }));
      return;
    }
    if (step === 1) {
      if (!formData.otp || formData.otp.length < 4) {
        setError("Enter the verification code from your email.");
        return;
      }
      setStep(2);
      return;
    }
    if (formData.newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      setError("Both passwords must match.");
      return;
    }
    setWaiting(true);
    dispatch(
      updatePassword({
        email: formData.email,
        otp: formData.otp,
        newPassword: formData.newPassword,
      })
    );
  };

  return (
    <div className="login-main">
      <Box className="login-panel">
        <BrandLogo product="stock" size={40} />
        <Typography sx={{ mt: 3, mb: 1, fontWeight: 800 }} variant="h4">
          Reset password
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Recover access to your Sparquill Stock workspace with a one-time code sent
          to your email inbox.
        </Typography>
        <Box className="login-form">
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={formData.email}
            disabled={step >= 1}
            onChange={(e) =>
              setFormData({ ...formData, email: e.currentTarget.value })
            }
          />
          {step >= 1 && (
            <TextField
              fullWidth
              label="Verification code"
              placeholder="Check your Sparquill Stock email"
              value={formData.otp}
              disabled={step >= 2}
              onChange={(e) =>
                setFormData({ ...formData, otp: e.currentTarget.value })
              }
            />
          )}
          {step === 2 && (
            <>
              <PasswordField
                label="New password"
                autoComplete="new-password"
                value={formData.newPassword}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    newPassword: e.currentTarget.value,
                  })
                }
              />
              <PasswordField
                label="Confirm password"
                autoComplete="new-password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    confirmPassword: e.currentTarget.value,
                  })
                }
              />
            </>
          )}
          <Button
            variant="contained"
            fullWidth
            sx={{ py: 1.3 }}
            onClick={handleClick}
            disabled={waiting}
          >
            {waiting
              ? "Please wait..."
              : step === 0
              ? "Send code"
              : step === 1
              ? "Continue"
              : "Update password"}
          </Button>
          {info && <Alert severity="info">{info}</Alert>}
          {error && <Alert severity="error">{error}</Alert>}
        </Box>
        <Typography color="text.secondary" sx={{ mt: 3, textAlign: "center" }}>
          Remembered your password?{" "}
          <Link component={RouterLink} to="/login">
            Sign in
          </Link>
        </Typography>
      </Box>
    </div>
  );
};

export default ForgotPassword;
