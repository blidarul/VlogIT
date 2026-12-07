
const server = 'http://localhost:1312'
import { useEffect, useState } from "react"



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
        return (<div>
            {user.name}
            {user.mail}
            {user.nrTel}
        </div>)
    }

    return (<div> EROARE USER </div>)
}   