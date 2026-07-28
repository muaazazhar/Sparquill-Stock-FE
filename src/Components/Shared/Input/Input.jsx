import { Divider } from "@mui/material";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import "./input.css";

const Input = ({
  name,
  type,
  showLabel,
  rows,
  columns,
  textarea,
  divider,
  placeHolder,
  require,
  value,
  disable,
  id,
  label,
  setFormData,
  formData,
  onChange,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  const handleDataChange = (e) => {
    setFormData({
      ...formData,
      [name]: e.target.value,
    });
  };

  return (
    <>
      <div className="input-fields">
        {showLabel && <label htmlFor={name}>{label}</label>}
        {textarea ? (
          <textarea
            required={require}
            autoComplete="on"
            name={name}
            id={name}
            cols={columns}
            rows={rows}
            defaultValue={value}
            placeholder={placeHolder}
            onChange={onChange ? onChange : handleDataChange}
            disabled={disable}
          />
        ) : (
          <div className={isPassword ? "input-with-toggle" : undefined}>
            <input
              type={isPassword && showPassword ? "text" : type}
              name={name}
              autoComplete="on"
              id={id || name}
              defaultValue={value}
              required={require}
              placeholder={placeHolder}
              onChange={onChange ? onChange : handleDataChange}
              disabled={disable}
            />
            {isPassword && (
              <button
                type="button"
                className="password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            )}
          </div>
        )}
      </div>
      {divider && <Divider sx={{ m: "1% 0" }} />}
    </>
  );
};

Input.defaultProps = {
  type: "text",
  rows: "30",
  columns: "30",
  textarea: false,
  showLabel: true,
  divider: true,
  require: true,
  disable: false,
  id: "",
};

export default Input;
