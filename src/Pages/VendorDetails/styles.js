const mainDiv = {
    display: "flex",
    flexDirection: "column",
    width: { md: "95%", xs: "auto" },
    margin: { md: "auto", xs: "0" },
    backgroundColor: "background.paper",
    border: 1, borderColor: "divider",
    borderRadius: "10px",
    padding: "1%",
  },
  headerDiv = {
    display: "flex",
    position: "relative",
    flexWrap: {md: "noWrap", xs:"wrap"},
  },
  viewButton = {
    width: "0.5%",
    borderRadius: "10px",
    position: {md: "absolute", xs: "static"}, 
    right: "2%",
  },
  headerText = {
    fontSize: "1.5em",
    fontWeight: "600"
  },
  subCategoryName = {
    display: "flex",
    alignItems: "center",
    justifyContent: "start",
    m: 4
  }

export { viewButton, headerDiv, mainDiv, headerText, subCategoryName };
