import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { Avatar, Box, Button, Pagination, Typography } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./tables.css";
import { noRecord, statusIcon, statusText } from "./styles";
import CircleIcon from "@mui/icons-material/Circle";

function resolveColumnKeys(keys, safeData) {
  if (Array.isArray(keys) && keys.length > 0) {
    return keys;
  }
  if (!safeData.length) {
    return [];
  }
  return Object.keys(
    safeData.reduce(
      (best, row) =>
        Object.keys(row).length > Object.keys(best).length ? row : best,
      safeData[0]
    )
  );
}

export default function Tables({
  label,
  keys,
  rowsPerPage,
  hidden,
  viewRoute,
  data,
  view,
  routeQueryString,
}) {
  const [page, setPage] = useState(1);
  const [image, setImage] = useState(false);
  const navigate = useNavigate();
  const [genTable, setGenTable] = useState(false);
  let round = 0;
  let count = 0;
  const safeData = Array.isArray(data) ? data : [];
  const columnKeys = useMemo(
    () => resolveColumnKeys(keys, Array.isArray(data) ? data : []),
    [keys, data]
  );

  if (safeData.length / rowsPerPage < 1) {
    count = 1;
  } else {
    if (safeData.length % rowsPerPage > 0 && safeData.length / rowsPerPage !== 1) {
      round = 1;
    } else {
      round = 0;
    }
    count = parseInt(safeData.length / rowsPerPage, 10) + round;
  }

  useEffect(() => {
    if (label.includes("Image") || columnKeys.includes("photo")) {
      setImage(true);
    } else {
      setImage(false);
    }
    setGenTable(safeData.length > 0);
  }, [data, label, safeData.length, columnKeys]);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const renderCell = (key, val) => {
    if (key === "status") {
      return (
        <Typography sx={statusText}>
          <CircleIcon
            color={
              val === "Pending"
                ? "warning"
                : val === "Approved" || val === "Resolved"
                ? "success"
                : "error"
            }
            sx={statusIcon}
          />
          {val}
        </Typography>
      );
    }
    if (typeof val === "string" && val.length > 50) {
      return `${val.slice(0, 50).trimEnd()}…`;
    }
    if (val === null || val === undefined || val === "") {
      return "-";
    }
    return val;
  };

  return (
    <div>
      {genTable ? (
        <div className="table-content">
          <TableContainer className="table-container">
            <Table>
              <TableHead className="table-head">
                <TableRow>
                  {label.map((item) => (
                    <TableCell key={item} className="table-cell" align="center">
                      {item}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {safeData
                  .slice(
                    (page - 1) * rowsPerPage,
                    (page - 1) * rowsPerPage + rowsPerPage
                  )
                  .map((row, i) => (
                    <TableRow key={row.id || i}>
                      {columnKeys.map((key, index) => {
                        const val = row[key];
                        return (
                          <TableCell key={`${key}-${index}`} align="center">
                            {(key === "photo" || (index === 1 && image)) ? (
                              <Avatar
                                src={val ? val.toString() : ""}
                                sx={{ ml: "33%" }}
                                alt=""
                              />
                            ) : (
                              renderCell(key, val)
                            )}
                          </TableCell>
                        );
                      })}
                      {view && (
                        <TableCell align="center">
                          <Button
                            onClick={() => {
                              navigate(
                                viewRoute + row.id + (routeQueryString || "")
                              );
                            }}
                          >
                            View
                          </Button>
                        </TableCell>
                      )}
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
            <Pagination
              className="pagination"
              variant="outlined"
              color="primary"
              shape="rounded"
              size="large"
              hidden={hidden}
              count={count}
              page={page}
              onChange={handlePageChange}
            />
          </TableContainer>
        </div>
      ) : (
        <Box>
          <Typography sx={noRecord}>No records found</Typography>
        </Box>
      )}
    </div>
  );
}

Tables.defaultProps = {
  hidden: false,
  view: true,
  routeQueryString: "",
  keys: undefined,
};
