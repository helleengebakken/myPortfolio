import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink className="nav-link" to="/">
        Home
      </NavLink>
      <NavLink className="nav-link" to="/AboutMe">
        About Me
      </NavLink>
      <NavLink className="nav-link" to="/MyProjects">
        My Projects
      </NavLink>
    </nav>
  );
}
