import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { BrandLogo, company, currentProduct } from "../../brand";
import { motion } from "framer-motion";
import "./home.css";

const Home = () => {
  return (
    <Box className="nf-home">
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: 3,
          }}
        >
          <BrandLogo product="novaflow" size={40} />
          <Stack direction="row" spacing={1.5}>
            <Button component={RouterLink} to="/login" color="inherit">
              Sign in
            </Button>
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              color="primary"
            >
              Request access
            </Button>
          </Stack>
        </Box>

        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          sx={{
            minHeight: { xs: "70vh", md: "76vh" },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" },
            gap: { xs: 4, md: 8 },
            alignItems: "center",
            py: { xs: 5, md: 8 },
          }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{ color: "primary.main", fontWeight: 700 }}
            >
              {company.name}
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: 36, md: 56 },
                fontWeight: 800,
                letterSpacing: "-0.04em",
                mb: 2,
                maxWidth: 560,
                mt: 1,
              }}
            >
              {currentProduct.name}
            </Typography>
            <Typography
              sx={{
                color: "text.secondary",
                fontSize: { xs: 16, md: 18 },
                maxWidth: 460,
                mb: 4,
                lineHeight: 1.7,
              }}
            >
              {currentProduct.tagline} Track assets, vendors, requests, and
              complaints in one calm workspace built for operations teams.
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
              <Button
                component={RouterLink}
                to="/login"
                variant="contained"
                size="large"
                sx={{ px: 3.5, py: 1.4 }}
              >
                Open dashboard
              </Button>
              <Button
                component={RouterLink}
                to="/register"
                variant="outlined"
                size="large"
                sx={{ px: 3.5, py: 1.4 }}
              >
                Request access
              </Button>
            </Stack>
          </Box>

          <Box className="nf-home__panel">
            <Box className="nf-home__card nf-home__card--primary">
              <Typography variant="overline" sx={{ opacity: 0.8 }}>
                Product family
              </Typography>
              <Typography variant="h4" sx={{ mt: 1, fontWeight: 800 }}>
                Part of Novalith Labs
              </Typography>
              <Typography sx={{ mt: 1.5, maxWidth: 300, opacity: 0.85 }}>
                Same design language as NovaCart and NovaHire: shared marks,
                tokens, and interaction patterns.
              </Typography>
            </Box>
            <Box className="nf-home__card">
              <BrandLogo product="novacart" size={28} />
            </Box>
            <Box className="nf-home__card">
              <BrandLogo product="novahire" size={28} />
            </Box>
          </Box>
        </Box>
      </Container>
      <Box
        component="footer"
        sx={{
          borderTop: "1px solid",
          borderColor: "divider",
          py: 2.5,
          textAlign: "center",
          color: "text.secondary",
          fontSize: 14,
        }}
      >
        © {new Date().getFullYear()} {company.name}. {currentProduct.name}{" "}
        inventory operations.
      </Box>
    </Box>
  );
};

export default Home;
