/** Shared MUI sx objects that respect light/dark theme tokens. */

export const panel = {
  width: { md: "95%", xs: "100%" },
  height: "auto",
  display: "flex",
  margin: "auto",
  backgroundColor: "background.paper",
  color: "text.primary",
  flexDirection: "column",
  justifyContent: "center",
  border: 1,
  borderColor: "divider",
  borderRadius: "20px",
  boxShadow: { md: 1, xs: "none" },
};

export const pageHeader = {
  fontSize: "2em",
  fontWeight: 600,
  margin: "1%",
  color: "text.primary",
};

export const statsRow = {
  display: "flex",
  flexWrap: "wrap",
  width: "95%",
  margin: "auto",
  justifyContent: "space-evenly",
  borderBottom: 1,
  borderColor: "divider",
};

export const tableHeaderRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "90%",
  margin: "1% auto",
  color: "text.primary",
};

export const tabsRow = {
  display: "flex",
  width: "95%",
  alignItems: "center",
  justifyContent: "flex-end",
  margin: "1%",
};

export const chartRow = {
  width: "95%",
  margin: "auto",
  display: "flex",
};

export const contentPanel = {
  backgroundColor: "background.paper",
  color: "text.primary",
  border: 1,
  borderColor: "divider",
  borderRadius: "20px",
  boxShadow: { md: 1, xs: "none" },
};
