import "./NavBar.css";
import logoIT from "../assets/navbar/logoIT.png";
import { NavLink } from "react-router";

export default function NavBar({ signedIn }) {
    return (
        <nav className="nav-bar-container">
            <div className="nav-logo-wrapper">
                Vlog
                <img src={logoIT} />
            </div>
            <div className="nav-links-container">
                <NavLink className={({isActive}) => isActive ? "active-nav-link-wrapper" : "nav-link-wrapper"} to="/">Home</NavLink>
                
                {signedIn && (
                    <NavLink className={({isActive}) => isActive ? "active-nav-link-wrapper" : "nav-link-wrapper"} to="/search">Search</NavLink>
                )}
                
                {!signedIn && (
                        <NavLink className={({isActive}) => isActive ? "active-nav-link-wrapper" : "nav-link-wrapper"} to="/sign-up">Sign up</NavLink>
                )}

                {!signedIn && (
                        <NavLink className={({isActive}) => isActive ? "active-nav-link-wrapper" : "nav-link-wrapper"} to="/sign-in">Sign in</NavLink>
                )}

                {signedIn && (
                    <NavLink className={({isActive}) => isActive ? "active-nav-link-wrapper" : "nav-link-wrapper"} to="/profile">Profile</NavLink>            
                )}

                {/* {signedIn && (
                    <NavLink className={({isActive}) => isActive ? "active-nav-link-wrapper" : "nav-link-wrapper"} to="/sign-out">Sign out</NavLink>            
                )} */}
            </div>
        </nav>
    );
}
