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
    alignItems: "center",
    flexWrap: {md: "noWrap", xs:"wrap"},
  },
  headerText = {
    fontSize: "2em",
    fontWeight: "500",
    m: "0 2%",
  },
  acceptButton = {
    backgroundColor: "primary.main",
    position: {md: "absolute", xs: "static"},
    right: "2%",
    borderRadius: "10px"
  },
  rejectButton = {
    position: {md: "absolute", xs: "static"},
    right: "13%",
    borderRadius: "10px"
  },
  pendingStyles = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    m: "0 1%",
    width: "5%",
    padding: "0.3%",
    backgroundColor: "info.main",
    textAlign: "center",
    color: "white",
    fontWeight: 600,
    borderRadius: "10px",
  },
  userText = {
    fontSize: "2em",
    fontWeight: "500"
  }

export { main, headerDiv, acceptButton, rejectButton, headerText, pendingStyles, userText };
