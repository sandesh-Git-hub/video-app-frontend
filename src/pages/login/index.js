import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUserInfo } from "../../redux/userInfoSlice";
import { login } from "../../services/service";
import { useNavigate } from "react-router-dom";
import Img from "../../components/contentImage";
import "../../styles/login.scss";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onInputChange = (e) => {
    const { value, name } = e.target;

    if (name === "email") {
      setEmail(value);
      return;
    }
    setPassword(value);
  };

  const onLoginSuccess = (res) => {
    dispatch(setUserInfo(res));
    navigate("/");
  };

  const onLoginFailed = (errorMsg) => {
    if (errorMsg) {
      setError({ loginError: errorMsg });
    }
  };

  const validate = () => {
    let isError = false;
    const errorData = {};
    if (!email) {
      errorData.email = "Email is required";
      isError = true;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        errorData.email = "Invalid email";
        isError = true;
      } else {
        errorData.email = "";
      }
    }

    if (!password) {
      errorData.password = "Password is required";
      isError = true;
    }

    setError(errorData);
    return isError;
  };

  const onLoginClick = () => {
    if (!validate()) {
      const userObj = {
        userName: email,
        password,
      };
      login(userObj, onLoginSuccess, onLoginFailed);
    }
  };

  return (
    <div className="login">
      <div className="login-container">
        <div className="left">
          <div className="img">
            <Img src="/images/ShadowsInTheWoods.jpeg" />
          </div>
        </div>
        <div className="right">
          <div className="app-name">
            <label>Video App</label>
          </div>
          <div className="login-inputs">
            <div className="txt-login">
              <span>Log in</span>
            </div>
            <div className="input-group">
              <label className="login-lbl" htmlFor="email">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={onInputChange}
                name="email"
              />
              {error.email && (
                <label className="lbl-error">{error.email}</label>
              )}
            </div>

            <div className="input-group">
              <label className="login-lbl" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={onInputChange}
                placeholder="••••••••"
                name="password"
              />
              {error.password && (
                <label className="lbl-error">{error.password}</label>
              )}
            </div>

            <button onClick={onLoginClick} className="sign-in-btn">
              Sign In
            </button>
            {error.loginError && (
              <label className="lbl-error">{error.loginError}</label>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
