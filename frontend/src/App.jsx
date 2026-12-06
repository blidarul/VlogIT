import { useState } from "react";
import "./App.css";
import SignUpPage from "./pages/sign_up/SignUp";
import HomePageAddon from "./pages/home/home";
import selfieFrame from "./assets/background/img6.png"
import NavBar from "./NavBar";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";

function App() {
    return (
        <Router>
            <NavBar />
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
            </Routes>
        </Router>
    );
}

export default App;
