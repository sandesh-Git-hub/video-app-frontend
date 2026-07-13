import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUserInfo } from "../../redux/userInfoSlice";
import { useNavigate } from "react-router-dom";
import { logout } from "../../services/service";

export default function Logout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    logout(onLogoutSuccess);
  }, []);

  const onLogoutSuccess = (isUserLogout) => {
    if (isUserLogout) {
      dispatch(setUserInfo(null));
      navigate("/login");
    }
  };

  return <div>Please wait....</div>;
}
