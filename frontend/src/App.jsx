import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign_up/SignUp'
import logoIT from "./assets/logoIT.png"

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
  const [count, setCount] = useState(0)

  return (
    <div className='container'>
      <SignUpPage />
    </div>
  )
}

export default App
