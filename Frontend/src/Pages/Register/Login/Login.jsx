import { useContext, useState } from "react";
import "./Login.css";
import { AuthContext } from "../../../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [userCredentials, setUserCredentials] = useState({
    email: undefined,
    password: undefined,
  });

  const { user, loading, error, dispatch } = useContext(AuthContext);

  const navigate = useNavigate();

  const HandleChange = (e) => {
    setUserCredentials((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  /*

  const HandleLogin = async (e) => {
    e.preventDefault(); // it will not refresh our page
    dispatch({ type: "LOGIN_START" });
    try {
      const result = await axios.post(
        "http://localhost:8080/api/auth/login",
        userCredentials
      );
      //   console.log("Response Data", result.data);
      dispatch({ type: "LOGIN_SUCCESS", payload: result.data });

      alert(`Hello ${result.data.username}, You are ${result.data.Message} !`);
    } catch (err) {
      //   console.log("error is", err);
      dispatch({ type: "LOGIN_FAILURE", payload: err.response.data });
      alert(err.response.data.message);
      
    }
  };

  
    console.log("error", error);
  console.log("userDetails", user);

*/

  const HandleLogin = async (e) => {
    e.preventDefault();
    dispatch({ type: "LOGIN_START" });
    try {
      const result = await axios.post(
        "http://localhost:8080/api/auth/login",
        userCredentials
      );
      dispatch({ type: "LOGIN_SUCCESS", payload: result.data });
      navigate("/");
      alert(
        `Hello ${result.data.username}, You are ${result.data.Message}! redirected to home page`
      );
    } catch (err) {
      dispatch({ type: "LOGIN_FAILURE", payload: err.response.data });
      //   alert(err.response.data.message);
    }
  };

  return (
    <div className="login">
      <div className="loginContainer">
        <h2>Login Page</h2>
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
