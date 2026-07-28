
const superAdminRoutes = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Organizations", path: "/organizations" },
    { label: "Admins", path: "/admins" },
    { label: "Access requests", path: "/access-requests" },
    { label: "Complaints", path: "/complaints" },
  ],
  adminRoutes = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Departments", path: "/departments" },
    { label: "Inventory", path: "/inventory" },
    { label: "Categories", path: "/categories" },
    { label: "Employees", path: "/employees" },
    { label: "Access requests", path: "/access-requests" },
    { label: "Requests", path: "/requests" },
    { label: "Returns", path: "/returns" },
    { label: "Complaints", path: "/complaints" },
    { label: "Vendors", path: "/vendors" },
  ],
  employeeRoutes = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Requests", path: "/requests" },
    { label: "Complaints", path: "/complaints" },
  ],
  Role = {
    SuperAdmin: "superadmin",
    Admin: "admin",
    Employee: "employee",
  },
  dashboardRoute = "/dashboard",
  brand = {
    company: "Novalith Labs",
    name: "NovaFlow",
    tagline: "Inventory operations, clarified.",
  };

export {
  superAdminRoutes,
  adminRoutes,
  employeeRoutes,
  Role,
  dashboardRoute,
  brand,
};
