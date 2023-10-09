import "./Navbar.css";


function Navbar() {
  return (
    <div className="navbar">
      <div className="nav-container">
        <span className="logo">GreateBooking</span>
        <div className="btn-items">
          <button className="navbtn">Register</button>
          <button className="navbtn"> Login </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
