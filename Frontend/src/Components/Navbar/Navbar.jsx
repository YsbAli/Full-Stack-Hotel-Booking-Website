import { useContext } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

function Navbar() {
  const { user } = useContext(AuthContext);
  // console.log(user);

  return (
    <div className="navbar">
      <div className="nav-container">
        <h2>
          <Link className="logo" to="/">
            Great Booking
          </Link>
        </h2>
        {user ? (
          user.username
        ) : (
          <div className="btn-items">
            <button className="navbtn">
              <Link to="/signup" style={{ textDecoration: "none" }}>
                Register
              </Link>
              {/* Register */}
            </button>
            <button className="navbtn">
              <Link to="/login" style={{ textDecoration: "none" }}>
                Login
              </Link>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
