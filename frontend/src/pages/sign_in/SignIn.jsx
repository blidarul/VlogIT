import { useState } from 'react'
import './SignIn.css'
import passImage from "../../assets/sign_up/lock.png"
import mailImage from "../../assets/sign_up/mail.png"
import InputSignUp from '../input/input'
import { NavLink, useNavigate } from 'react-router'

export default function SignInPage({ onLogin }) {
    const [rememberMail, setRememberMail] = useState('')
    const [rememberPass, setRememberPass] = useState('')
    const [errorMsg, setErrorMsg] = useState('')

    const navigate = useNavigate()


    const server = 'http://localhost:1312'

    async function handleSignIn(mail, parola) {
        try {
            const requestBody = {
                mail: mail,
                parola: parola
            }
            const serverResponse = await fetch(server + "/login", {
                credentials: "include",
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(requestBody)
            })

            if (serverResponse.status == 401) {
                setErrorMsg('Email sau parola gresita')
            } else if (!serverResponse.ok) {
                setErrorMsg('PROBLEMA SERVER!')
            } else {
                onLogin()
                navigate("/")
            }
        } catch (error) {
            console.log("handleSigIn FAIL:", error)
            setErrorMsg('SERVER DOWN!!!!!')
        }
    }

    return (<div className="signin-container">
        <div className="signin-title-wrapper">
            <p>Bine ai revenit, influencer IT!</p>
        </div>
        <div className="signin-inputs-container">
            <InputSignUp text={'E-mail'} image={mailImage} setThing={setRememberMail} />
            <InputSignUp text={'Password'} image={passImage} setThing={setRememberPass} />
        </div>

        {errorMsg !== '' && (
            <div className="signin-error-msg-wrapper"> {errorMsg} </div>
        )}

        <div className="signin-button-wrapper">
            <button
                onClick={() => {
                    setErrorMsg('')
                    if (rememberMail == '' || rememberPass == '')
                        setErrorMsg('Completeaza ambele campuri!')
                    else {
                        handleSignIn(rememberMail, rememberPass)
                    }
                }}
            >
                Log in
            </button>
        </div>
        <div className="signin-bottom-message-wrapper">
            No account? Press here to <NavLink to="/sign-up"> sign up.</NavLink>
        </div>
    </div>)
}