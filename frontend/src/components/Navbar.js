import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-left">
        Hospital System
      </div>

      <div className="navbar-right">
        <Link to="/patients">Patients</Link>
        <Link to="/appointments">Appointments</Link>
        <button
          onClick={() => {
            localStorage.removeItem("loggedIn");
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
