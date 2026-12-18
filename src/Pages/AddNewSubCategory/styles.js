const createMainDiv = {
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
  header = {
    display: "flex",
    alignitems: "center",
    flexWrap: {md: "noWrap", xs:"wrap"},
  },
  headerText = {
    fontSize: "2em",
    fontWeight: "500",
  },
  saveButton = {
    backgroundColor: "primary.main",
    position: {md: "absolute", xs: "static"}, 
    right: "3%",
  },
  addButton = {
    backgroundColor: "primary.main",
    borderRadius: "10px"
  },
  cancelButton = {
    color: "GrayText",
    backgroundColor: "lightGray",
    position: { md: "absolute", xs: "static" },
    right: "10%",
  };

export { createMainDiv, headerText, saveButton, header, cancelButton, addButton };
