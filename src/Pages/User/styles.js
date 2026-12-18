const searchStyles = {
    backgroundColor: "background.paper",
    width: "20%",
    height: "50px",
    display: "flex",
    justifyContent: "space-evenly",
    alignItems: "center",
    borderRadius: "10px",
    border: 1, borderColor: "divider"
},
mainDiv = {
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
addButton = {
    backgroundColor: "primary.main",
    position: {md: "absolute", xs: "static"},
    right: "3%"
},
headerDiv = {
    display: "flex",
    width: "80%",
    flexWrap: {md: "noWrap", xs:"wrap"},
    alignItems: "center"
},
headerText = {
    fontSize: "2em",
    fontWeight: "600",
    margin: "0 2%"
}

export {
    searchStyles,
    mainDiv,
    addButton,
    headerDiv,
    headerText
}