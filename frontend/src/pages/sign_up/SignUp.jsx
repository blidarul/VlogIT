import "./SignUp.css"
import InputSignUp from "../input/input.jsx"
import nameImage from "../../assets/sign_up/person.png"
import phoneImage from "../../assets/sign_up/phone.png"
import mailImage from "../../assets/sign_up/mail.png"
import passImage from "../../assets/sign_up/lock.png"
import { useState } from "react"

export default function SignUpPage() {
    const [rememberName, setRememberName] = useState('')
    const [rememberPhone, setRememberPhone] = useState('')
    const [rememberMail, setRememberMail] = useState('')
    const [rememberPass, setRememberPass] = useState('')
    const [rememberConfPass, setRememberConfPass] = useState('')
    const [errorMsg, setErrorMsg] = useState('')

    const server = 'http://localhost:1312'

    async function handlesignUp(nume, parola, mail, telefon) {
        try {
            const requestBody = {
                name: nume,
                parola: parola,
                mail: mail,
                nrTel: telefon
            }
            const serverResponse = await fetch(server + "/user-post", {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(requestBody)
            })

            if (serverResponse.status == 409) {
                setErrorMsg('User cu acelasi email deja in baza de date!')
            } else if (!serverResponse.ok) {
                setErrorMsg('PROBLEMA SERVER!')
            }
        } catch (error) {
            console.log("handleSignup FAIL:", error)
            setErrorMsg('SERVER DOWN!!!!!')
        }
    }


    return (
        <div className="signup-container">
            <div className="title-wrapper">
                <p>Pregatit sa devii influencer IT?</p>
            </div>
            <div className="inputs-container">
                <InputSignUp text={'Full Name'} image={nameImage} setThing={setRememberName} />
                <InputSignUp text={'Phone Number'} image={phoneImage} setThing={setRememberPhone} />
                <InputSignUp text={'E-mail'} image={mailImage} setThing={setRememberMail} />
                <InputSignUp text={'Password'} image={passImage} setThing={setRememberPass} />
                <InputSignUp text={'Confirm Password'} image={passImage} setThing={setRememberConfPass} />
            </div>

            {errorMsg !== '' && (
                <div className="error-msg-wrapper"> {errorMsg} </div>
            )}

            <div className="button-wrapper">
                <button
                    onClick={() => {
                        setErrorMsg('')
                        if (rememberMail == '' || rememberName == '' || rememberPass == '' || rememberConfPass == '' || rememberPhone == '')
                            setErrorMsg('Completeaza toate campurile!')
                        else
                            if (rememberPass !== rememberConfPass)
                                setErrorMsg('Parola trebuie sa fie aceeasi!')
                            else {
                                handlesignUp(rememberName, rememberPass, rememberMail, rememberPhone)
                            }
                        //console.log(rememberName, ">>>>", rememberPhone, ">>>>", rememberMail, ">>>>", rememberPass, ">>>>", rememberConfPass)
                    }}
                >
                    Sign Up
                </button>
            </div>
        </div>
    )
}