import { Card, CardContent, Typography, Box } from "@mui/material";
import ArrowDropUpRoundedIcon from "@mui/icons-material/ArrowDropUpRounded";
import "./cards.css";

const Cards = ({ title, amount, info, color }) => {
  return (
    <Card id="stats-card" elevation={0}>
      <CardContent>
        <Typography gutterBottom variant="body2" color="text.secondary">
          {title}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Typography gutterBottom variant="h3" color="text.primary" sx={{ fontWeight: 800 }}>
            {amount}
          </Typography>
          <ArrowDropUpRoundedIcon fontSize="large" color={color || "success"} />
        </Box>
        <Typography variant="body2" color="text.secondary">
          {info}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default Cards;
