const searchStyles = {
    backgroundColor: "background.paper",
    width: "20%",
    height: "50px",
    display: "flex",
    justifyContent: "space-around",
    borderRadius: "10px",
    border: 1, borderColor: "divider"
}, main = {
    display: "flex",
    flexDirection: "column",
    width: { md: "95%", xs: "auto" },
    margin: { md: "auto", xs: "0" },
    backgroundColor: "background.paper",
    border: 1, borderColor: "divider",
    borderRadius: "10px",
    position: "relative",
    padding: "1%",
    flexWrap: "wrap"
  },
  headerDiv = {
    display: "flex",
    width: "70%",
    alignItems: "center",
    flexWrap: {md: "noWrap", xs:"wrap"},
    margin: "1%"
  },
  headerText = {
    fontSize: "2em",
    fontWeight: "600",
    m: "0 2%"
  },
  addButton = {
    backgroundColor: "primary.main",
    position: {md: "absolute", xs: "static"},
    right: "2%",
    top: "5%"
  }

export { searchStyles, main, headerDiv, addButton, headerText };