const main = {
    display: "flex",
    flexDirection: "column",
    width: { md: "95%", xs: "auto" },
    margin: { md: "auto", xs: "0" },
    backgroundColor: "background.paper",
    border: 1, borderColor: "divider",
    borderRadius: "10px",
    position: "relative",
    padding: "1%",
  },
  headerDiv = {
    display: "flex",
    width: "80%",
    flexWrap: {md: "noWrap", xs:"wrap"},
    justifyContent: "space-between",
    alignItems: "center"
  },
  addButton = {
    backgroundColor: "primary.main",
    position: {md: "absolute", xs: "static"}, 
    right: "2%",
  },
  divider = {
    margin: "2% 0",
  },
  headerText = {
    fontSize: "2em",
    fontWeight: "600",
  },
  searchStyles = {
    backgroundColor: "background.paper",
    width: "20%",
    height: "50px",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    borderRadius: "10px",
    border: 1, borderColor: "divider",
  },
  headerSelects = {
    display: "flex",
    width : "60%"
  };

export {
  main,
  addButton,
  divider,
  headerText,
  headerDiv,
  searchStyles,
  headerSelects,
};
