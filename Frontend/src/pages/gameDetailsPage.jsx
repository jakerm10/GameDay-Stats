import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getGameByID } from "../services/gameService";

function GameDetailsPage() {
    const { gameId } = useParams();

    const [game, setGame] = useState(null); //inital value: null

    //creates loading and setLoading, the value of loading or not and the func to update
    const [loading, setLoading] = useState(true); //until not loading, it is loading
    //creates error and setError, the error and the func to update
    const [error, setError] = useState(null); //no error until one is found

    useEffect(() => {
        //attempt to get the teams from the imported function, store as a value in data, then set the teams variable using the
        //func defined above
        async function loadGame() {
            try{
                const data = await getGameByID(gameId);
                setGame(data);
            } catch (err) { //if there's an error, assign it here
                setError(err.message);
            } finally { // once the try or catch is complete run this, sets loading to false because the teams are in
                setLoading(false);
            }
        }
        loadGame();
    }, [gameId]);

    if (loading) return <h1>Loading Game Data...</h1>
    if (error) return <h1>Error loading game data: {error}</h1>
    return(
        <div>
            <h1>
                {game.home_points}{" "}
                <Link to={`/teams/${game.home_team_id}`}>
                    {game.homeTeam} 
                </Link> 
                {" "}VS{" "}
                <Link to={`/teams/${game.away_team_id}`}>
                    {game.awayTeam}
                </Link>
                {" "}{game.away_points}
            </h1>

            {game.playoff == null
                ? 
                <h2>
                    Week{" "}{game.week}, {game.season}
                </h2>
                : 
                <h2>
                    Playoffs {game.season}
                </h2>
                }
        </div>
    )
}

export default GameDetailsPage;