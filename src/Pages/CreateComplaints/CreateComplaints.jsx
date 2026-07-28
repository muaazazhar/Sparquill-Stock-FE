import { Alert, AlertTitle, Avatar, Box, Button, Divider } from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
  cancelButton,
  header,
  imageUploadDiv,
  main,
  saveButton,
  uploadImage,
} from "./styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ImageIcon from "@mui/icons-material/Image";
import Input from "../../Components/Shared/Input/Input";
import { useEffect, useState } from "react";
import PhotoUpload from "../../Components/Shared/PhotoUpload/PhotoUpload";
import { useDispatch, useSelector } from "react-redux";
import { createComplaint } from "../../Redux/complaint/complaintAction";

const CreateComplaint = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    photos: [{ image: "" }],
  });
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useDispatch();
  const { complaintData } = useSelector((state) => state);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    dispatch(createComplaint(formData));
  };

  useEffect(() => {
    if (!submitting) return;
    if (complaintData?.error) {
      setSubmitting(false);
      return;
    }
    if (complaintData?.createdComplaint) {
      navigate("/complaints");
    }
  }, [complaintData, submitting, navigate]);

  return (
    <Box sx={main}>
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
          form="complaint-form"
          type="submit"
          disabled={submitting}
        >
          {submitting ? "Saving..." : "Save"}
        </Button>
      </Box>
      <Divider sx={{ m: "2% 0" }} />
      {complaintData?.error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {complaintData.error}
        </Alert>
      )}
      <Box component="form" id="complaint-form" onSubmit={handleSubmit}>
        <Input
          name={"title"}
          label={"Title"}
          placeHolder={"Enter a title for complaint"}
          setFormData={setFormData}
          formData={formData}
        />
        <Input
          label={"Description"}
          name={"description"}
          placeHolder={"Enter description here..."}
          textarea={true}
          rows={"10"}
          columns={"60"}
          setFormData={setFormData}
          formData={formData}
        />
      </Box>
      <Box sx={imageUploadDiv}>
        <Alert severity="info">
          <AlertTitle>Attachments</AlertTitle>
          You can upload multiple attachments to this complaint
        </Alert>
        <Box sx={imageUploadDiv}>
          {formData.photos.map((obj, i) => (
            <Avatar
              key={i}
              src={obj.image}
              variant="rounded"
              sx={uploadImage}
              alt={obj.image ? "Complaint attachment" : ""}
            >
              <ImageIcon sx={{ width: "100%" }} />
            </Avatar>
          ))}
        </Box>
        <PhotoUpload
          setImage={(image) => {
            setFormData({
              ...formData,
              photos: [...formData.photos, { image }],
            });
          }}
        />
      </Box>
    </Box>
  );
};

export default CreateComplaint;
