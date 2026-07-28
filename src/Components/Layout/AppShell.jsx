import {
  Avatar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
  useMediaQuery,
  AppBar,
  Tooltip,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  adminRoutes,
  employeeRoutes,
  superAdminRoutes,
  Role,
} from "../../Constant/componentConstants";
import { useDispatch, useSelector } from "react-redux";
import { logOut } from "../../Redux/user/userAction";
import { BrandLogo, useBrandTheme, company, currentProduct } from "../../brand";
import { useTheme } from "@mui/material/styles";
import { Menu as MenuIcon, Moon, Sun, LogOut } from "lucide-react";
import { motion } from "framer-motion";

const drawerWidth = 268;

const AppShell = ({ children }) => {
  const theme = useTheme();
  const { mode, toggleMode } = useBrandTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [pages, setPages] = useState([]);
  const data = useSelector((state) => state.userValidation);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (data.role === Role.SuperAdmin) {
      setPages(superAdminRoutes);
    } else if (data.role === Role.Admin) {
      setPages(adminRoutes);
    } else {
      setPages(employeeRoutes);
    }
  }, [data.role]);

  const handleLogout = () => {
    dispatch(logOut());
    navigate("/");
    setAnchorEl(null);
  };

  const drawer = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
        borderRight: "1px solid",
        borderColor: "divider",
      }}
    >
      <Box
        sx={{ px: 2.5, py: 2.5, cursor: "pointer" }}
        onClick={() => navigate("/dashboard")}
      >
        <BrandLogo product="novaflow" size={34} />
        <Typography
          sx={{ mt: 1.25, color: "text.secondary", fontSize: 12, pl: 0.25 }}
        >
          {currentProduct.tagline}
        </Typography>
      </Box>
      <List sx={{ px: 1.5, py: 1, flex: 1 }}>
        {pages.map((page, index) => {
          const active = location.pathname.startsWith(page.path);
          return (
            <ListItemButton
              key={page.path + page.label}
              component={motion.div}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03, duration: 0.2 }}
              onClick={() => {
                navigate(page.path);
                setMobileOpen(false);
              }}
              sx={{
                mb: 0.5,
                borderRadius: "10px",
                color: active ? "primary.contrastText" : "text.primary",
                backgroundColor: active ? "primary.main" : "transparent",
                "&:hover": {
                  backgroundColor: active ? "primary.main" : "action.hover",
                },
              }}
            >
              <ListItemText
                primary={page.label}
                primaryTypographyProps={{ fontWeight: active ? 700 : 500 }}
              />
            </ListItemButton>
          );
        })}
      </List>
      <Box sx={{ px: 2.5, py: 2, color: "text.secondary", fontSize: 12 }}>
        © {new Date().getFullYear()} {company.name}
      </Box>
    </Box>
  );

  return (
    <Box
      sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}
    >
      <AppBar
        position="fixed"
        color="inherit"
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          bgcolor: "rgba(255,255,255,0.82)",
          backdropFilter: "blur(12px)",
          "[data-theme='dark'] &": {
            bgcolor: "rgba(30,41,59,0.82)",
          },
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between", gap: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {isMobile && (
              <IconButton
                edge="start"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
              >
                <MenuIcon size={20} strokeWidth={1.75} />
              </IconButton>
            )}
            <Typography
              variant="h6"
              sx={{
                fontFamily: '"Manrope", sans-serif',
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              {pages.find((p) => location.pathname.startsWith(p.path))?.label ||
                currentProduct.name}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Tooltip title={mode === "light" ? "Dark mode" : "Light mode"}>
              <IconButton onClick={toggleMode} aria-label="Toggle color mode">
                {mode === "light" ? (
                  <Moon size={18} strokeWidth={1.75} />
                ) : (
                  <Sun size={18} strokeWidth={1.75} />
                )}
              </IconButton>
            </Tooltip>
            <Box
              sx={{
                textAlign: "right",
                display: { xs: "none", sm: "block" },
                mr: 0.5,
              }}
            >
              <Typography sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                {data.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {data.role}
              </Typography>
            </Box>
            <IconButton
              onClick={(e) => setAnchorEl(e.currentTarget)}
              aria-label="Account menu"
            >
              <Avatar src="/avatar.png" alt={data.name || "User"} />
            </IconButton>
            <Menu
              open={Boolean(anchorEl)}
              anchorEl={anchorEl}
              onClose={() => setAnchorEl(null)}
            >
              <MenuItem onClick={handleLogout}>
                <LogOut size={16} strokeWidth={1.75} style={{ marginRight: 8 }} />
                Log out
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": { width: drawerWidth, border: 0 },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": { width: drawerWidth, border: 0 },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Toolbar />
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          sx={{
            flex: 1,
            p: { xs: 2, md: 3 },
            bgcolor: "background.default",
            color: "text.primary",
          }}
        >
          {children}
        </Box>
        <Box
          component="footer"
          sx={{
            px: 3,
            py: 2,
            borderTop: "1px solid",
            borderColor: "divider",
            color: "text.secondary",
            fontSize: 13,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <span>
            {currentProduct.name} · {company.name}
          </span>
          <span>{currentProduct.tagline}</span>
        </Box>
      </Box>
    </Box>
  );
};

export default AppShell;
