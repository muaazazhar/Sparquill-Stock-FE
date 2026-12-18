import { Card, CardContent, Typography } from "@mui/material";
import "./cards.css";

const Cards = ({ title, amount, info }) => {
  return (
    <Card id="stats-card" elevation={0}>
      <CardContent>
        <Typography gutterBottom variant="body2" color="text.secondary">
          {title}
        </Typography>
        <Typography gutterBottom variant="h3" color="text.primary" sx={{ fontVariantNumeric: "tabular-nums" }}>
          {amount}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {info}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default Cards;
