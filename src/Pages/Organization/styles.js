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
    alignItems: "center",
  },
  addButton = {
    backgroundColor: "primary.main",
    position: {md: "absolute", xs: "static"},
    right: "2%",
  },
  searchStyles = {
    backgroundColor: "background.paper",
    width: "25%",
    height: "50px",
    display: "flex",
    justifyContent: "space-around",
    borderRadius: "10px",
    border: 1, borderColor: "divider",
    margin: "0 2%"
  };

export { searchStyles, main, headerDiv, addButton };
