import { Alert, Box, Button, Divider, Typography } from "@mui/material";
import {
  createMainDiv,
  header,
  headerText,
  saveButton,
  cancelButton,
} from "./styles";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Input from "../../Components/Shared/Input/Input";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createDepartment } from "../../Redux/department/departmentAction";

const CreateDepartment = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNo: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useDispatch();
  const { departmentData } = useSelector((state) => state);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    dispatch(createDepartment(formData));
  };

  useEffect(() => {
    if (!submitting) return;
    if (departmentData?.error) {
      setError(departmentData.error);
      setSubmitting(false);
      return;
    }
    if (departmentData?.created) {
      navigate("/departments");
    }
  }, [departmentData, submitting, navigate]);

  return (
    <Box sx={createMainDiv}>
      <Box sx={header}>
        <Button
          size="small"
          startIcon={<ArrowBackIcon />}
          sx={{ color: "GrayText", marginRight: "2%" }}
          onClick={() => {
            navigate(-1);
          }}
        >
          Back
        </Button>
        <Typography sx={headerText}>Create Department</Typography>
        <Button
          sx={cancelButton}
          onClick={() => {
            navigate(-1);
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          color="success"
          sx={saveButton}
          form="department-form"
          type="submit"
          disabled={submitting}
        >
          {submitting ? "Saving..." : "Save"}
        </Button>
      </Box>
      <Divider sx={{ m: "2% 0" }} />
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <Box component="form" id="department-form" onSubmit={handleSubmit}>
        <Input
          name={"name"}
          label={"Name"}
          placeHolder={"Enter department name"}
          setFormData={setFormData}
          formData={formData}
        />
        <Input
          name={"email"}
          label={"Email"}
          placeHolder={"Enter department email"}
          setFormData={setFormData}
          formData={formData}
        />
        <Input
          name={"contactNo"}
          label={"Contact No"}
          placeHolder={"Enter contact number"}
          setFormData={setFormData}
          formData={formData}
        />
      </Box>
    </Box>
  );
};

export default CreateDepartment;
