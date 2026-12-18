const mainDiv = {
    width: { md: "95%", xs: "100%" },
    border: 1, borderColor: "divider",
    margin: "auto",
    backgroundColor: "background.paper",
    borderRadius: "10px",
    padding: "1%",
    position: { md: "relative", xs: "static" },
  },
  infoDiv = {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    margin: "1%",
  },
  imgDiv = {
    display: "flex",
    width: {md: "10%", xs: "30%"},
    justifyContent: "center",
    alignItems: "center",
  },
  info = {
    display: "flex",
    flexWrap: "wrap",
    width: "80%",
    alignItems: "center",
    justifyContent: "space-evenly",
  },
  img = {
    border: 1, borderColor: "divider",
    width: {md: "80%", xs: "100%"},
    height: "80%",
  },
  editButton = {
    backgroundColor: "primary.main",
    position: { md: "absolute", xs: "static" },
    right: "2%",
    top: "5%",
  },
  linkStyles = {
    textDecoration: "none",
    color: "text.secondary",
  },
  tableDiv = {
    m: 4,
  },
  tableHeader = {
    display: "flex",
    justifyContent: "space-between",
    m: 2,
  },
  tableHeaderText = {
    fontWeight: "600"
  };

export {
  mainDiv,
  img,
  info,
  editButton,
  imgDiv,
  infoDiv,
  linkStyles,
  tableDiv,
  tableHeader,
  tableHeaderText,
};
