import { useState } from "react";
import { IconButton, InputAdornment, TextField } from "@mui/material";
import { Eye, EyeOff } from "lucide-react";

/**
 * MUI TextField with show/hide password toggle.
 * Forwards standard TextField props; `type` is controlled internally.
 */
const PasswordField = ({
  label = "Password",
  autoComplete = "current-password",
  ...props
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      fullWidth
      required
      label={label}
      autoComplete={autoComplete}
      {...props}
      type={visible ? "text" : "password"}
      InputProps={{
        ...props.InputProps,
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              aria-label={visible ? "Hide password" : "Show password"}
              onClick={() => setVisible((v) => !v)}
              onMouseDown={(e) => e.preventDefault()}
              edge="end"
              size="small"
            >
              {visible ? <EyeOff size={18} /> : <Eye size={18} />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
};

export default PasswordField;
