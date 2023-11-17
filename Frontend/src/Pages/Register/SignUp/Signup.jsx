import "./Signup.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import Login from "../Login/Login";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    // Handle signup logic here
    console.log("Signup logic goes here");
  };

  return (
    <div className="Main-Container">
      <div className="auth-container">
        <h2>Register Page</h2>
        <div className="reg">
          <h2>
            <Link className="link" to="/signup">
              Sign Up
            </Link>
          </h2>
          <h2>
            <Link className="link" to="/login">
              Log In
            </Link>
          </h2>
        </div>
        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="text"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
