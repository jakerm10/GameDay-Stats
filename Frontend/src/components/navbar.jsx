import { Link } from "react-router-dom";
import "../css/navbar.css"

function Navbar(){
    return(
        <nav className="navbar">
            <Link to={`/teams`}>
                <h2>Teams</h2>
            </Link>
            <Link to={`/`}>
                <h1>Gameday Stats</h1>
            </Link>
            <Link to={`/games`}>
                <h2>Games</h2>
            </Link>
        </nav>
    )
}
export default Navbar;