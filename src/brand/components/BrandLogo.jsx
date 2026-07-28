import { Box, Typography } from "@mui/material";
import { company, products } from "../tokens";

const marks = {
  novalith: "/brand/novalith-labs.svg",
  novaflow: "/brand/novaflow.svg",
  novacart: "/brand/novacart.svg",
  novahire: "/brand/novahire.svg",
};

const wordmarks = {
  novalith: company.name,
  novaflow: products.novaflow.name,
  novacart: products.novacart.name,
  novahire: products.novahire.name,
};

/**
 * Shared Novalith ecosystem logo.
 * product: 'novalith' | 'novaflow' | 'novacart' | 'novahire'
 */
const BrandLogo = ({
  product = "novaflow",
  size = 36,
  withWordmark = true,
  inverted = false,
}) => {
  const src = marks[product] || marks.novaflow;
  const label = wordmarks[product] || products.novaflow.name;

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1.25,
        userSelect: "none",
      }}
    >
      <Box
        component="img"
        src={src}
        alt=""
        width={size}
        height={size}
        sx={{
          display: "block",
          filter: inverted ? "brightness(0) invert(1)" : "none",
        }}
      />
      {withWordmark && (
        <Box sx={{ lineHeight: 1.05 }}>
          <Typography
            component="span"
            sx={{
              display: "block",
              fontFamily: '"Manrope", sans-serif',
              fontWeight: 800,
              letterSpacing: "-0.04em",
              fontSize: size > 32 ? 20 : 17,
              color: inverted ? "#F8FAFC" : "text.primary",
            }}
          >
            {label}
          </Typography>
          {product !== "novalith" && (
            <Typography
              component="span"
              sx={{
                display: "block",
                fontSize: 11,
                color: inverted ? "rgba(248,250,252,0.7)" : "text.secondary",
                fontWeight: 500,
                mt: 0.25,
              }}
            >
              by {company.shortName}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
};

export default BrandLogo;
