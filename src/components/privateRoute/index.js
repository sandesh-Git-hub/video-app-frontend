import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { getUserInfo } from "../../services/service";
import { setUserInfo } from "../../redux/userInfoSlice";

const PrivateRoute = () => {
  const dispatch = useDispatch();
  const { userInfo, isLoading } = useSelector((state) => state.userAuthInfo);

  useEffect(() => {
    async function fetchUserInfo() {
      try {
        const info = await getUserInfo();
        dispatch(setUserInfo(info));
      } catch {
        dispatch(setUserInfo(null));
      }
    }
    fetchUserInfo();
  }, [dispatch]);

  if (isLoading) {
    return <div>Loading...!</div>;
  }

  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
