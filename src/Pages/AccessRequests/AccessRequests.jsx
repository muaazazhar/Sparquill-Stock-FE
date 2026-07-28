import {
  Box,
  Button,
  IconButton,
  InputBase,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Select from "../../Components/Shared/Select/Select";
import { Role } from "../../Constant/componentConstants";
import { accessRequestStatusOptions } from "../../Constant/tablesData";
import {
  getAccessRequests,
  searchAccessRequests,
  selectAccessRequestStatus,
  updateAccessRequest,
} from "../../Redux/accessRequest/accessRequestAction";
import {
  headerDiv,
  headerText,
  mainDiv,
  searchStyles,
} from "../User/styles";
import { useDebouncedCallback } from "../../hooks/useDebouncedCallback";

const AccessRequests = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { accessRequestData, userValidation } = useSelector((state) => state);
  const requests = accessRequestData.requests || [];
  const selected = requests.find((r) => r.id === selectedId);

  useEffect(() => {
    dispatch(getAccessRequests());
  }, [dispatch]);

  const debouncedSearch = useDebouncedCallback((value) => {
    dispatch(searchAccessRequests({ search: value }));
  }, 400);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setStatus("");
    debouncedSearch(value);
  };

  const handleStatus = (e) => {
    const value = e.target.value;
    setStatus(value);
    setSearch("");
    dispatch(selectAccessRequestStatus(value));
  };

  const handleMark = (nextStatus) => {
    if (!selectedId) return;
    dispatch(updateAccessRequest({ id: selectedId, status: nextStatus }));
  };

  const createUserPath =
    userValidation.role === Role.SuperAdmin
      ? "/user/admin/create"
      : "/user/employee/create";

  return (
    <Box sx={mainDiv}>
      <Box sx={headerDiv}>
        <Typography sx={headerText}>Access requests</Typography>
        <Box component="form" sx={searchStyles}>
          <InputBase
            sx={{ textAlign: "center" }}
            placeholder="Search name, email, org..."
            value={search}
            onChange={handleSearch}
          />
          <IconButton type="button" color="primary">
            <SearchIcon />
          </IconButton>
        </Box>
        <Select
          label="Select Status"
          menuItems={accessRequestStatusOptions}
          value="status"
          html="status"
          defaultValue={status}
          noLabel={true}
          onChange={handleStatus}
        />
      </Box>

      <Typography color="text.secondary" sx={{ mx: 2, mb: 2 }}>
        Requests from the public Request access form. Create a user, then mark
        the request Fulfilled.
      </Typography>

      {selected && (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            mx: 2,
            mb: 2,
            p: 1.5,
            borderRadius: 2,
            border: 1,
            borderColor: "divider",
            alignItems: "center",
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600, mr: 1 }}>
            #{selected.id} · {selected.name}
          </Typography>
          <Button
            size="small"
            variant="outlined"
            onClick={() => handleMark("Reviewed")}
          >
            Mark reviewed
          </Button>
          <Button
            size="small"
            variant="outlined"
            color="success"
            onClick={() => handleMark("Fulfilled")}
          >
            Mark fulfilled
          </Button>
          <Button
            size="small"
            variant="outlined"
            color="error"
            onClick={() => handleMark("Rejected")}
          >
            Reject
          </Button>
          <Button
            size="small"
            variant="contained"
            onClick={() =>
              navigate(createUserPath, {
                state: {
                  name: selected.name,
                  email: selected.email,
                  organizationHint: selected.organization,
                  accessRequestId: selected.id,
                },
              })
            }
          >
            Create user
          </Button>
          <Button size="small" onClick={() => setSelectedId(null)}>
            Clear
          </Button>
        </Box>
      )}

      <TableContainer sx={{ px: 2, pb: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              {[
                "ID",
                "Name",
                "Email",
                "Organization",
                "Submitted",
                "Status",
                "Action",
              ].map((label) => (
                <TableCell key={label} align="center" sx={{ fontWeight: 700 }}>
                  {label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {requests.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No access requests yet.
                </TableCell>
              </TableRow>
            ) : (
              requests.map((row) => (
                <TableRow
                  key={row.id}
                  selected={selectedId === row.id}
                  hover
                >
                  <TableCell align="center">{row.id}</TableCell>
                  <TableCell align="center">{row.name}</TableCell>
                  <TableCell align="center">{row.email}</TableCell>
                  <TableCell align="center">{row.organization}</TableCell>
                  <TableCell align="center">{row.submitted_at}</TableCell>
                  <TableCell align="center">{row.status}</TableCell>
                  <TableCell align="center">
                    <Button
                      size="small"
                      onClick={() => setSelectedId(row.id)}
                    >
                      Manage
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default AccessRequests;
