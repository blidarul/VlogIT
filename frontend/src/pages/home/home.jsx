import "./home.css"


export function BlueStripTitle()
{
    return(<div className="blue-strip-wrapper">
        <div className="home-title-wrapper">
            Bine ai venit la platforma de vloguri a departamentului de IT!
        </div>
    </div>)
}

export function HomeExtraScreen()
{
    return(<div className="home-extra-bg-wrapper">
        </div>)
}

export default function HomePageAddon()
{
    return(<div className="home-extra-container">
        <BlueStripTitle />
        <HomeExtraScreen />
    </div>)
}