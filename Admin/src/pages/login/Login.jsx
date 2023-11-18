import { useContext, useState } from "react";
import "./login.scss";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

function Login() {
  const [userCredentials, setUserCredentials] = useState({
    email: undefined,
    password: undefined,
  });

  const { loading, error, dispatch } = useContext(AuthContext);

  const navigate = useNavigate();

  const HandleChange = (e) => {
    setUserCredentials((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const HandleLogin = async (e) => {
    e.preventDefault();
    dispatch({ type: "LOGIN_START" });
    try {
      const result = await axios.post(
        "http://localhost:8080/api/auth/login",
        userCredentials
      );

      console.log(result);
      if (result.data.isAdmin) {
        dispatch({ type: "LOGIN_SUCCESS", payload: result.data.details });
        navigate("/");
      } else {
        dispatch({
          type: "LOGIN_FAILURE",
          payload: { message: "You are not Admin!" },
        });
      }
    } catch (err) {
      dispatch({ type: "LOGIN_FAILURE", payload: err.response.data });
      //   alert(err.response.data.message);
    }
  };

  return (
    <div className="login">
      <div className="loginContainer">
        <div className="reg">
          <h2>Login Page</h2>
        </div>
        <input
          type="text"
          placeholder="email"
          id="email"
          onChange={HandleChange}
        />
        <input
          type="password"
          placeholder="password"
          id="password"
          onChange={HandleChange}
        />
        <button disabled={loading} onClick={HandleLogin} className="loginBtn">
          Login
        </button>
        {error && <span className="error">{error.message}</span>}
      </div>
    </div>
  );
}

export default Login;
