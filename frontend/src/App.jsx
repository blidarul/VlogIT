import { useState } from "react";
import "./App.css";
import SignUpPage from "./pages/sign_up/SignUp.jsx";
import SignInPage from "./pages/sign_in/SignIn.jsx";
import HomePageAddon from "./pages/home/home.jsx";
// import ProfilePage from "./pages/profile/profile.jsx";
import selfieFrame from "./assets/background/img6.png";
import NavBar from "./header_footer/NavBar.jsx";
import Footer from "./header_footer/Footer.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import { useEffect } from "react";

const server = 'http://localhost:1312'

function App() {
    const [signedIn, setSignedIn] = useState(false)

    async function handleSignOut() {
    const response = await fetch(server + "/logout", {
        method: "POST",
        credentials: "include"
    });

    if (!response.ok) throw new Error("Sign-out failed");
    setSignedIn(false);
}

    useEffect(() => {
        fetch(server + "/session", {
            credentials: "include"
        }).then((response) => {
            if (response.ok) {
                setSignedIn(true)
            } else {
                setSignedIn(false)
            }
        })
    }, [])

    return (
        <Router>
            <NavBar signedIn={signedIn} onSignOut={handleSignOut}/>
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
                    {/* <ProfilePage /> */}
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
