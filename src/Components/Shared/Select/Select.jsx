import { Box, Divider, MenuItem, TextField, Typography } from "@mui/material";
import { dividerStyles, mainDiv, selectStyles, textDiv } from "./styles";

const Select = ({
  noLabel,
  label,
  menuItems,
  country,
  disabled,
  value,
  defaultValue,
  html,
  onChange,
  selfValue,
  divider,
  name,
  setFormData,
  formData,
  clearable,
  clearLabel = "All",
  required,
}) => {
  const width = noLabel ? "100%" : "60%";
  const allowClear = clearable ?? Boolean(noLabel);
  const isRequired = required ?? !allowClear;
  const selectedValue =
    defaultValue === undefined || defaultValue === null ? "" : defaultValue;
  // Avoid floating label overlapping renderValue ("All"/selected) when clearable.
  const fieldLabel = allowClear ? undefined : label;

  const handleDataChange = (e) => {
    if (setFormData) {
      setFormData({
        ...formData,
        [name]: e.target.value,
      });
    }
  };

  return (
    <>
      <Box sx={mainDiv}>
        {!noLabel && (
          <Box sx={textDiv}>
            <Typography>{label}</Typography>
          </Box>
        )}
        {menuItems && (
          <Box sx={{ width }}>
            <TextField
              select
              required={isRequired}
              variant="outlined"
              sx={selectStyles}
              value={selectedValue}
              label={fieldLabel}
              onChange={onChange ? onChange : handleDataChange}
              name={name || label}
              disabled={disabled}
              inputProps={{ "aria-label": label }}
              SelectProps={{
                displayEmpty: allowClear,
                renderValue: (selected) => {
                  if (selected === "" || selected === undefined || selected === null) {
                    return allowClear ? clearLabel : label;
                  }
                  if (country) {
                    const match = menuItems.find(
                      (item) => `${item.iso2}-${item.name}` === selected
                    );
                    return match ? match.name : selected;
                  }
                  if (selfValue) {
                    return selected;
                  }
                  const match = menuItems.find(
                    (item) => String(item[value]) === String(selected)
                  );
                  return match ? match[html] : selected;
                },
              }}
            >
              {allowClear && (
                <MenuItem value="">
                  <em>{clearLabel}</em>
                </MenuItem>
              )}
              {country &&
                menuItems.map((item, i) => (
                  <MenuItem key={i} value={`${item.iso2}-${item.name}`}>
                    {item.name}
                  </MenuItem>
                ))}
              {!country &&
                menuItems.map((item, i) => (
                  <MenuItem
                    key={i}
                    value={selfValue ? item : item[value]}
                  >
                    {selfValue ? item : item[html]}
                  </MenuItem>
                ))}
            </TextField>
          </Box>
        )}
      </Box>
      {divider && <Divider sx={dividerStyles} />}
    </>
  );
};

Select.defaultProps = {
  country: false,
  disabled: false,
  noLabel: false,
  divider: false,
  defaultValue: "",
  selfValue: false,
};

export default Select;
