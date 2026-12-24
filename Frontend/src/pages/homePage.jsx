import { Link } from "react-router-dom";

function HomePage(){
    return(
        <div>
            <h1>Gameday Stats</h1>
            <h2>College Football Teams</h2>
            <Link to={`/teams`}>
                <h2>Teams</h2>
            </Link>
            <Link to={`/games`}>
                <h2>Games</h2>
            </Link>
        </div>
    )
}
export default HomePage;