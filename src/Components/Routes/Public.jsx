import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { dashboardRoute } from "../../Constant/componentConstants";

const Public = () => {
  const data = useSelector((state) => state.userValidation);

  return data.token ? <Navigate to={dashboardRoute} replace /> : <Outlet />;
};

export default Public;
