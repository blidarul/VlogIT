import { useState } from "react";
import "./App.css";
import SignUpPage from "./pages/sign_up/SignUp.jsx";
import SignInPage from "./pages/sign_in/SignIn.jsx";
import HomePageAddon from "./pages/home/home.jsx";
import selfieFrame from "./assets/background/img6.png";
import NavBar from "./header_footer/NavBar.jsx";
import Footer from "./header_footer/Footer.jsx";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";

function App() {
    const [signedIn, setSignedIn] = useState(false)
    return (
        <Router>
            <NavBar signedIn={ signedIn }/>
            <Footer />
            <Routes>
                <Route path="/" element={<div>
                    <div className="main-page-container">
                        <img src={selfieFrame} className="selfie-image" />
                    </div>
                    <HomePageAddon />
                </div>} />

                <Route path="/sign-up" element={<div className="main-page-container">
                    <SignUpPage />
                </div>} />

                <Route path="/sign-in" element={<div className="main-page-container">
                    <SignInPage onLogin={() => setSignedIn(true)} />
                </div>} />

                <Route path="/search" element={<div className="main-page-container">
                    
                </div>} />

                <Route path="/profile" element={<div className="main-page-container">
                    
                </div>} />

                <Route path="/post-vlog" element={<div className="main-page-container">
                    
                </div>} />

                <Route path="/view-vlog" element={<div className="main-page-container">
                    
                </div>} />
            </Routes>
        </Router>
    );
}

export default App;
