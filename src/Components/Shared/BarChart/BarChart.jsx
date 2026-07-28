import { Chart } from "react-google-charts";
import { Box, CircularProgress, Typography, useTheme } from "@mui/material";
import { mainDiv } from "./styles";
import "./barChart.css";
import { useEffect, useMemo, useState } from "react";

const BarChart = (props) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const surface = theme.palette.background.paper;
  const textPrimary = theme.palette.text.primary;
  const textSecondary = theme.palette.text.secondary;
  const grid = isDark ? "#334155" : "#e2e8f0";
  const [loading, setLoading] = useState(true);

  const hasSeries =
    Array.isArray(props.data) &&
    props.data.length > 1 &&
    props.data.slice(1).some((row) =>
      row.slice(1).some((cell) => typeof cell === "number")
    );

  useEffect(() => {
    if (props.data !== undefined) {
      setLoading(false);
    }
  }, [props.data]);

  const options = useMemo(() => {
    const colors = props.dualLineChart ? ["#2563EB", "#10B981"] : ["#2563EB"];

    return {
      title: "Analytics",
      titleTextStyle: {
        color: textPrimary,
        fontSize: 16,
        bold: true,
        fontName: "Manrope",
      },
      colors,
      width: "100%",
      height: 420,
      bar: { groupWidth: "35%" },
      backgroundColor: {
        fill: surface,
        stroke: surface,
        strokeWidth: 0,
      },
      chartArea: {
        backgroundColor: {
          fill: surface,
          stroke: surface,
          strokeWidth: 0,
        },
        width: "80%",
        height: "70%",
        left: "12%",
        top: "15%",
      },
      legend: {
        position: props.dualLineChart ? "top" : "none",
        textStyle: {
          color: textPrimary,
          fontName: "Inter",
        },
      },
      hAxis: {
        textStyle: { color: textSecondary, fontName: "Inter" },
        titleTextStyle: { color: textSecondary },
        gridlines: { color: "transparent" },
        baselineColor: grid,
      },
      vAxis: {
        textStyle: { color: textSecondary, fontName: "Inter" },
        titleTextStyle: { color: textSecondary },
        gridlines: { color: grid, count: 5 },
        minorGridlines: { color: "transparent" },
        baselineColor: grid,
        format: "0",
      },
      tooltip: {
        isHtml: false,
        textStyle: { color: textPrimary },
      },
    };
  }, [grid, props.dualLineChart, surface, textPrimary, textSecondary]);

  return (
    <Box
      className={`nl-barchart ${isDark ? "nl-barchart--dark" : "nl-barchart--light"}`}
      sx={{
        ...mainDiv,
        bgcolor: "background.paper",
        width: "100%",
        borderRadius: 2,
        overflow: "hidden",
        minHeight: 420,
      }}
    >
      {loading ? (
        <CircularProgress sx={{ margin: "auto" }} />
      ) : !hasSeries ? (
        <Typography color="text.secondary" sx={{ m: "auto" }}>
          No chart data yet
        </Typography>
      ) : (
        <Chart
          key={`chart-${theme.palette.mode}-${props.dualLineChart ? "dual" : "single"}-${props.data.length}`}
          data={props.data}
          options={options}
          chartType="ColumnChart"
          width="100%"
          height="420px"
          legendToggle={Boolean(props.dualLineChart)}
        />
      )}
    </Box>
  );
};

export default BarChart;
