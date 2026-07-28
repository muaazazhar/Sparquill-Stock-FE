import Tables from "../../Components/Shared/Tables/Tables";
import { Box, Button, IconButton, InputBase, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import { vendorsLabel } from "../../Constant/tablesData";
import { searchStyles, headerDiv, headerText, main } from "./styles";
import { useEffect, useState } from "react";
import Select from "../../Components/Shared/Select/Select";
import { addButton } from "./styles";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getVendors, searchVendors, selectUsingCategory, selectUsingSubCategory } from "../../Redux/vendor/vendorAction";
import { getCategories } from "../../Redux/category/categoryAction";
import { useDebouncedCallback } from "../../hooks/useDebouncedCallback";

const Vendors = () => {
  const [search, setSearch] = useState(""),
    navigate = useNavigate(),
    dispatch = useDispatch(),
    [disabled, setDisabled] = useState(true),
    [subCategory, setSubCategory] = useState([]),
    [catSelect, setCatSelect] = useState(""),
    [subCatSelect, setSubCatSelect] = useState(""),
    { vendorData, categoryData } = useSelector((state) => state);

  const debouncedSearch = useDebouncedCallback((value) => {
    dispatch(searchVendors(value));
  }, 400);

  const handleSearch = (e) => {
    setCatSelect("");
    setSubCatSelect("");
    setSubCategory([]);
    setDisabled(true);
    setSearch(e.target.value);
    debouncedSearch(e.target.value);
  };

  const handleSelectCategory = (e) => {
    const value = e.target.value;
    setCatSelect(value);
    setSearch("");
    setSubCatSelect("");
    if (!value) {
      setSubCategory([]);
      setDisabled(true);
      dispatch(selectUsingCategory(""));
      return;
    }
    dispatch(selectUsingCategory(value));
    const match = (categoryData.categories || []).find(
      (category) => category.name === value
    );
    setSubCategory(match?.subCategories || []);
    setDisabled(false);
  };

  const handleSelectSubCategory = (e) => {
    setSearch("");
    setSubCatSelect(e.target.value);
    dispatch(selectUsingSubCategory(e.target.value));
  };

  useEffect(() => {
    dispatch(getVendors());
    dispatch(getCategories());
  }, [dispatch]);
  return (
    <Box sx={main}>
      <Box sx={headerDiv}>
        <Typography sx={headerText}>Vendors</Typography>
        <Box component="form" sx={searchStyles}>
          <InputBase
            sx={{ textAlign: "center", m: 1 }}
            placeholder="Search something..."
            value={search}
            onChange={handleSearch}
          />
          <IconButton type="button" sx={{ p: "5%" }} color="primary">
            <SearchIcon />
          </IconButton>
        </Box>
        <Select
          label={"Select Category"}
          menuItems={categoryData.categories}
          defaultValue={catSelect}
          value={"name"}
          html={"name"}
          noLabel={true}
          onChange={handleSelectCategory}
        />
        <Select
          label={"Select Sub-Category"}
          menuItems={subCategory}
          defaultValue={subCatSelect}
          value={"name"}
          html={"name"}
          disabled={disabled}
          noLabel={true}
          onChange={handleSelectSubCategory}
        />
        <Button
          startIcon={<AddIcon />}
          size="large"
          sx={addButton}
          color="success"
          variant="contained"
          onClick={() => {
            navigate("create");
          }}
        >
          {" "}
          ADD
        </Button>
      </Box>
      <Tables
        label={vendorsLabel}
        rowsPerPage={10}
        hidden={false}
        viewRoute={"details/"}
        data={vendorData.vendors ? vendorData.vendors : []}
      />
    </Box>
  );
};

export default Vendors;
