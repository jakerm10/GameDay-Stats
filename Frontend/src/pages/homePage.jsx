import { Link } from "react-router-dom";

function HomePage(){
    return(
        <div>
            <h2>College Football Teams</h2>
            <Link to={`/teams`}>
                <h2>Teams</h2>
            </Link>
            <h2>College Football Games</h2>
            <Link to={`/games`}>
                <h2>Games</h2>
            </Link>
        </div>
    )
}
export default HomePage;