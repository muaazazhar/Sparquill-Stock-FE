import { Box, Typography } from "@mui/material";
import { company, products } from "../tokens";

const marks = {
  sparquill: "/brand/sparquill.svg",
  stock: "/brand/stock.svg",
  shop: "/brand/shop.svg",
  talent: "/brand/talent.svg",
};

const wordmarks = {
  sparquill: company.name,
  stock: products.stock.name,
  shop: products.shop.name,
  talent: products.talent.name,
};

/**
 * Shared Sparquill ecosystem logo.
 * product: 'sparquill' | 'stock' | 'shop' | 'talent'
 */
const BrandLogo = ({
  product = "stock",
  size = 36,
  withWordmark = true,
  inverted = false,
}) => {
  const src = marks[product] || marks.stock;
  const label = wordmarks[product] || products.stock.name;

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
        sx={{ display: "block" }}
      />
      {withWordmark && (
        <Box sx={{ lineHeight: 1.05 }}>
          <Typography
            component="span"
            sx={{
              display: "block",
              fontFamily: '"Host Grotesk", sans-serif',
              fontWeight: 600,
              letterSpacing: "-0.02em",
              fontSize: size > 32 ? 20 : 17,
              color: inverted ? "#F7F6F2" : "text.primary",
            }}
          >
            {label}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default BrandLogo;
