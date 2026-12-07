const server = 'http://localhost:1312'
import { useEffect, useState } from "react"
import "./profile.css"
import profilePicPlaceholder from "../../assets/profile/profile_pic_placeholder.png"

export default function ProfilePage() {
    const [user, setUser] = useState(null)

    useEffect(() => {
        async function loadProfile() {
            const response = await fetch(server + "/me", {
                credentials: "include"
            })
            if (response.ok) {
                setUser(await response.json())
            }
        }

        loadProfile()
    }, [])

    if (user) {
        return (<div className="profile-container">
            <div className="personal-info-container">
                <img src={profilePicPlaceholder} className="profile-pic-wrapper"></img>
                <div className="user-subs-edit-container">
                    <p className="username-info-wrapper">User: {user.name}</p>
                    {/* <p className="mail-info-wrapper">Mail: {user.mail}</p>
                    <p className="phone-info-wrapper">Telefon: {user.nrTel}</p> */}
                    <div className="subs-edit-container">
                        <p className="subscribers-wrapper">Subscribers: N/A</p>
                        <button className="personal-info-button"> Edit profile </button>
                    </div>
                </div>
            </div>
            <div className="profile-videos-container">
                <div className="title-buttons-container">
                    <button className="create-button-wrapper"> Create post </button>
                    <h3 className="profile-vlogs-title-wrapper"> My vlogs </h3>
                    <button className="filter-button-wrapper"> {/*<img/>*/}Filters </button>
                </div>
                <p>
                    Not implemented yet.
                </p>
            </div>
        </div>)
    }

    return (<div className="profile-container">EROARE USER</div>)
}   