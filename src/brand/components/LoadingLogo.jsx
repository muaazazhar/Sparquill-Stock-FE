import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { company, currentProduct } from "../tokens";

const LoadingLogo = ({ label = currentProduct.name, fullscreen = false }) => {
  return (
    <Box
      sx={{
        minHeight: fullscreen ? "100vh" : 240,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        bgcolor: "background.default",
      }}
    >
      <Box
        component={motion.img}
        src="/brand/loading-logo.svg"
        alt=""
        width={56}
        height={56}
        animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <Typography
        sx={{
          fontFamily: '"Manrope", sans-serif',
          fontWeight: 700,
          letterSpacing: "-0.03em",
        }}
      >
        {label}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {company.name}
      </Typography>
    </Box>
  );
};

export default LoadingLogo;
