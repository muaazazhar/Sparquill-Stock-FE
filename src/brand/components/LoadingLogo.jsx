import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { currentProduct } from "../tokens";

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
        src="/brand/stock.svg"
        alt=""
        width={56}
        height={56}
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <Typography
        sx={{
          fontFamily: '"Host Grotesk", sans-serif',
          fontWeight: 700,
          letterSpacing: "-0.03em",
        }}
      >
        {label}
      </Typography>
    </Box>
  );
};

export default LoadingLogo;
