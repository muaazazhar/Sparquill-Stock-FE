import BarChart from "../../Components/Shared/BarChart/BarChart";
import Cards from "../../Components/Shared/Cards/Cards";
import { Link } from "react-router-dom";
import Tables from "../../Components/Shared/Tables/Tables";
import { adminEmpComplaintLabel } from "../../Constant/tablesData";
import "./dashboard.css";
import { Box, Typography } from "@mui/material";
import { useEffect } from "react";
import { headerText, mainDiv, stats, tableDiv } from "./styles";
import { useDispatch, useSelector } from "react-redux";
import {
  getComplaintCount,
  getComplaints,
} from "../../Redux/complaint/complaintAction";
import { getUserCount } from "../../Redux/user/userAction";
import { getItemCount } from "../../Redux/item/itemAction";
import { getVendorsCount } from "../../Redux/vendor/vendorAction";
import { getCategoryCount } from "../../Redux/category/categoryAction";
import { mapData } from "../../utils/mapChartData";

const AdminDashboard = () => {
  const dispatch = useDispatch(),
    {
      complaintData,
      userData,
      itemData,
      vendorData,
      categoryData,
    } = useSelector((state) => state);

  useEffect(() => {
    dispatch(getUserCount());
    dispatch(getComplaints());
    dispatch(getComplaintCount());
    dispatch(getItemCount());
    dispatch(getVendorsCount());
    dispatch(getCategoryCount());
  }, [dispatch]);

  return (
    <Box sx={mainDiv}>
      <Typography sx={headerText}>Dashboard</Typography>
      <Box sx={stats}>
        <Cards
          title={"Employees"}
          amount={userData?.totalCount ? userData.totalCount : "0"}
          info={`${
            userData?.currentMonthCount ?? "0"
          } new employees this month`}
        />
        <Cards
          title={"Inventory Items"}
          amount={itemData?.totalCount ? itemData.totalCount : "0"}
          info={`${
            itemData?.currentMonthCount ?? "0"
          } new items this month`}
        />
        <Cards
          title={"Vendors"}
          amount={vendorData?.totalCount ? vendorData.totalCount : "0"}
          info={`${
            vendorData?.currentMonthCount ?? "0"
          } new vendors this month`}
        />
        <Cards
          title={"Categories"}
          amount={categoryData?.totalCount ? categoryData.totalCount : "0"}
          info={`${
            categoryData?.currentMonthCount ?? "0"
          } new categories this month`}
        />
      </Box>
      <Box
        sx={{
          width: "95%",
          margin: "auto",
          display: "flex",
          flexWrap: { xs: "wrap", md: "nowrap" },
        }}
      >
        <Box sx={{ width: { xs: "100%", md: "50%" } }}>
          <Typography sx={{ fontWeight: 600, px: 1 }}>Items by category</Typography>
          <BarChart
            dualLineChart
            data={mapData({
              data: itemData?.monthlyCount,
              defaultOpt: "category",
              opt1: "Unassigned",
              opt2: "Assigned",
              label: [["Category", "Unassigned", "Assigned"]],
              dualLineChart: true
            })}
          />
        </Box>
        <Box sx={{ width: { xs: "100%", md: "50%" } }}>
          <Typography sx={{ fontWeight: 600, px: 1 }}>Complaints per month</Typography>
          <BarChart
            dualLineChart
            data={mapData({
              data: complaintData?.monthlyCount,
              defaultOpt: "month",
              opt1: "Pending",
              opt2: "Resolved",
              label: [["Month", "Pending", "Resolved"]],
              dualLineChart: true
            })}
          />
        </Box>
      </Box>
      <Box sx={tableDiv}>
        <Typography variant="p">Recent Complaints</Typography>
        <Link className="all-link" to="/complaints">
          See all
        </Link>
      </Box>
      <Tables
        label={adminEmpComplaintLabel}
        rowsPerPage={4}
        hidden={true}
        viewRoute={"/complaints/details/"}
        data={complaintData.complaints ? complaintData.complaints : []}
      />
    </Box>
  );
};

export default AdminDashboard;
