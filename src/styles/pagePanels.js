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
  py: 2,
  border: 1,
  borderColor: "divider",
  borderRadius: "16px",
};

export const pageHeader = {
  fontSize: "2em",
  fontWeight: 600,
  width: "95%",
  margin: "8px auto",
  color: "text.primary",
};

export const statsRow = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
  gap: 2,
  width: "95%",
  margin: "8px auto 24px",
};

export const tableHeaderRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "95%",
  margin: "16px auto",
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
  borderRadius: "16px",
};
