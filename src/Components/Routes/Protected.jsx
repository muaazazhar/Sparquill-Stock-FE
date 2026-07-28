import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import AppShell from "../Layout/AppShell";

const Protected = ({ allowedRoles }) => {
  const data = useSelector((state) => state.userValidation);
  const authenticated = Boolean(data.token);
  const authorized = authenticated && allowedRoles.includes(data.role);

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  return authorized ? (
    <AppShell>
      <Outlet />
    </AppShell>
  ) : (
    <Navigate to="/dashboard" replace />
  );
};

export default Protected;
