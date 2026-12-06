import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign_up/SignUp'
import logoIT from "./assets/navbar/logoIT.png"
import HomePageAddon from './pages/home/home'

// function NavBar()
// {

//   return(<div className="nav-bar-container">
//     <div className= "nav-logo-wrapper">
//       Vlog <img src={logoIT} />
//     </div>
//     <div className= "nav-buttons-container">
//       <button> Search </button>
//       <button> Login </button>
//       <button> Register </button>
//     </div>
//   </div>)
// }

function App() {
  return (
    <div>
      <div className='main-page-container'>
      </div>
      <HomePageAddon />
    </div>
  )
}

export default App
