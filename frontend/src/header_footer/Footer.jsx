import './Footer.css';
import instaIcon from "../assets/footer/instagram.png"
import facebookIcon from "../assets/footer/facebook.png"
import youtubeIcon from "../assets/footer/youtube.png"
import twitchIcon from "../assets/footer/twitch.png"

export default function Footer() {
    return (<div className="socials-container">
        <a href="https://www.instagram.com/lsacbucuresti/" target="_blank">
            <img src={instaIcon} />
        </a>
        <a href="https://www.facebook.com/LsacBucuresti/" target="_blank">
            <img src={facebookIcon} />
        </a>
        <a href="https://www.youtube.com/@LSACBucuresti" target="_blank">
            <img src={youtubeIcon} />
        </a>
        <a href="https://www.twitch.tv/lsac_bucuresti" target="_blank">
            <img src={twitchIcon} />
        </a>
    </div>)
}