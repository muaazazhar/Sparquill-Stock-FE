import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { Role } from "../../Constant/componentConstants";

/** Back-compat: `/user` → role-appropriate list path. */
const UserListRedirect = () => {
  const { userValidation } = useSelector((state) => state);

  if (userValidation.role === Role.SuperAdmin) {
    return <Navigate to="/admins" replace />;
  }

  return <Navigate to="/employees" replace />;
};

export default UserListRedirect;
