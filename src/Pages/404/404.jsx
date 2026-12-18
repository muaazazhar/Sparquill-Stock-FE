import { Box, Button, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { BrandLogo, company } from "../../brand";
import "./404.css";

const NotFound = () => {
  return (
    <Box className="notFound-main">
      <BrandLogo product="stock" size={40} />
      <Typography
        variant="h2"
        sx={{
          mt: 3,
          fontWeight: 800,
          fontFamily: '"Host Grotesk", sans-serif',
          letterSpacing: "-0.04em",
        }}
      >
        404
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 1, mb: 3, maxWidth: 360 }}>
        This page does not exist in Sparquill Stock. Head back home or open your
        dashboard.
      </Typography>
      <Box
        sx={{
          display: "flex",
          gap: 1.5,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <Button component={RouterLink} to="/" variant="contained">
          Go home
        </Button>
        <Button component={RouterLink} to="/dashboard" variant="outlined">
          Dashboard
        </Button>
      </Box>
      <Typography variant="caption" color="text.secondary" sx={{ mt: 4 }}>
        {company.name}
      </Typography>
    </Box>
  );
};

export default NotFound;
