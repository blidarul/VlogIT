import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign_up/SignUp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='container'>
      <SignUpPage />
    </div>
  )
}

export default App
