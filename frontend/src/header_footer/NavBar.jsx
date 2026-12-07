import "./NavBar.css";
import logoIT from "../assets/navbar/logoIT.png";
import { NavLink } from "react-router";

export default function NavBar() {
    return (
        <nav className="nav-bar-container">
            <div className="nav-logo-wrapper">
                Vlog
                <img src={logoIT} />
            </div>
            <div className="nav-links-container">
                <NavLink className={({isActive}) => isActive ? "active-nav-link-wrapper" : "nav-link-wrapper"} to="/">Home</NavLink>
                <NavLink className={({isActive}) => isActive ? "active-nav-link-wrapper" : "nav-link-wrapper"} to="/sign-up">Sign-up</NavLink>
                <NavLink className={({isActive}) => isActive ? "active-nav-link-wrapper" : "nav-link-wrapper"} to="/sign-in">Sign-in</NavLink>
                <NavLink className={({isActive}) => isActive ? "active-nav-link-wrapper" : "nav-link-wrapper"} to="/profile">Profile</NavLink>            
            </div>
        </nav>
    );
}
