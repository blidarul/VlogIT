
const server = 'http://localhost:1312'

const response = await fetch(server + "/me",{
    credentials: "include"
})

const user = await response.json();

export default function ProfilePage()
{
    return (<div>
        {user.name}
        {user.mail}
        {user.nrTel}
    </div>)
}