import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { BrandLogo, company } from "../../brand";
import "./home.css";

/** Sample rows for the product preview. */
const SAMPLE_ITEMS = [
  { item: "Dell Latitude 5540", department: "Warehouse Operations", holder: "Sofia Alvarez", status: "With employee", tone: "out" },
  { item: "Zebra DS2208 scanner", department: "Fleet Maintenance", holder: "Ava Thompson", status: "Return requested", tone: "wait" },
  { item: "Uplift V2 desk", department: "IT & Infrastructure", holder: "Liam Brooks", status: "With employee", tone: "out" },
  { item: "MacBook Pro 14", department: "Procurement", holder: "Unassigned", status: "In storage", tone: "in" },
  { item: "Microsoft 365 licence", department: "IT & Infrastructure", holder: "Ethan Cole", status: "With employee", tone: "out" },
];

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
          <BrandLogo product="stock" size={40} />
          <Stack direction="row" spacing={1.5} sx={{ whiteSpace: "nowrap" }}>
            <Button component={RouterLink} to="/login" color="inherit">
              Sign in
            </Button>
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              color="primary"
              sx={{ display: { xs: "none", sm: "inline-flex" } }}
            >
              Request access
            </Button>
          </Stack>
        </Box>

        <Box
          sx={{
            minHeight: { xs: "70vh", md: "76vh" },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "5fr 6fr" },
            gap: { xs: 4, md: 8 },
            alignItems: "center",
            py: { xs: 5, md: 8 },
          }}
        >
          <Box>
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: 40, md: 58 },
                fontWeight: 500,
                lineHeight: 1.04,
                letterSpacing: "-0.035em",
                mb: 2.5,
                textWrap: "balance",
              }}
            >
              Know who has every laptop, scanner and desk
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
              Record each item once, assign it to an employee, and handle requests,
              returns and complaints from the same list.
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

          <Box
            className="nf-home__panel"
            role="img"
            aria-label="Inventory list showing each item, who has it and its status"
          >
            {SAMPLE_ITEMS.map((row) => (
              <Box key={row.item} className="nf-home__row">
                <Box>
                  <span className="nf-home__item">{row.item}</span>
                  <span className="nf-home__meta">{row.department}</span>
                </Box>
                <Box className="nf-home__holder">
                  <span className="nf-home__name">{row.holder}</span>
                  <span className={`nf-home__status nf-home__status--${row.tone}`}>{row.status}</span>
                </Box>
              </Box>
            ))}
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
        © {new Date().getFullYear()} {company.name}
      </Box>
    </Box>
  );
};

export default Home;
