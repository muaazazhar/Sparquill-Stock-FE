import {
  Box,
  Button,
  Divider,
  IconButton,
  InputBase,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import React, { useEffect, useState } from "react";
import {
  addButton,
  divider,
  headerDiv,
  headerSelects,
  headerText,
  main,
  searchStyles,
} from "./styles";
import Tables from "../../Components/Shared/Tables/Tables";
import { InventoryKeys, InventoryLabel } from "../../Constant/tablesData";
import { useNavigate } from "react-router-dom";
import Select from "../../Components/Shared/Select/Select";
import { useDispatch, useSelector } from "react-redux";
import {
  getItems,
  searchItems,
  selectUsingCategory,
  selectUsingSubCategory,
} from "../../Redux/item/itemAction";
import { getCategories } from "../../Redux/category/categoryAction";
import { useDebouncedCallback } from "../../hooks/useDebouncedCallback";

export default function Inventory() {
  const navigate = useNavigate(),
    [search, setSearch] = useState(""),
    [categorySelect, setCatSelect] = useState(""),
    [subCatSelect, setSubCatSelect] = useState(""),
    [subCategories, setSubCategories] = useState([]),
    [disabled, setDisabled] = useState(true),
    dispatch = useDispatch(),
    { itemData, categoryData } = useSelector((state) => state);

  useEffect(() => {
    dispatch(getItems());
    dispatch(getCategories());
  }, [dispatch]);

  const debouncedSearch = useDebouncedCallback((value) => {
    dispatch(searchItems(value));
  }, 400);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setCatSelect("");
    setSubCatSelect("");
    setSubCategories([]);
    setDisabled(true);
    debouncedSearch(value);
  };

  const handleSelectCategory = (e) => {
    const value = e.target.value;
    setCatSelect(value);
    setSubCatSelect("");
    setSearch("");
    if (!value) {
      setSubCategories([]);
      setDisabled(true);
      dispatch(selectUsingCategory(""));
      return;
    }
    dispatch(selectUsingCategory(value));
    const match = (categoryData.categories || []).find(
      (category) => category.name === value
    );
    setSubCategories(match?.subCategories || []);
    setDisabled(false);
  };

  const handleSelectSubCategory = (e) => {
    const value = e.target.value;
    setSubCatSelect(value);
    setSearch("");
    dispatch(
      selectUsingSubCategory({
        subCatSelect: value,
        categorySelect,
      })
    );
  };

  return (
    <Box sx={main}>
      <Box sx={headerDiv}>
        <Typography sx={headerText}>Inventory</Typography>
        <Box component="form" sx={searchStyles}>
          <InputBase
            value={search}
            sx={{ textAlign: "center", m: 1 }}
            placeholder="Search something..."
            onChange={handleSearch}
          />
          <IconButton type="button" sx={{ p: "5%" }} color="primary">
            <SearchIcon />
          </IconButton>
        </Box>
        <Box sx={headerSelects}>
          <Select
            label={"Select Category"}
            menuItems={categoryData.categories}
            defaultValue={categorySelect}
            value={"name"}
            html={"name"}
            noLabel={true}
            onChange={handleSelectCategory}
          />
          <Select
            label={"Select Sub-Category"}
            menuItems={subCategories}
            defaultValue={subCatSelect}
            disabled={disabled}
            value={"name"}
            html={"name"}
            noLabel={true}
            onChange={handleSelectSubCategory}
          />
        </Box>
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
          ADD Item
        </Button>
      </Box>
      <Divider sx={divider} />
      <Tables
        label={InventoryLabel}
        keys={InventoryKeys}
        rowsPerPage={10}
        viewRoute={"details/"}
        data={itemData?.items ? itemData.items : []}
      />
    </Box>
  );
}
