import { useEffect, useState } from "react";//////////////////////////////
import { Link } from "react-router-dom";
import { useParams, useSearchParams } from "react-router-dom";

import { getTeamByID } from "../services/teamService";
import { getGamesByTeam } from "../services/gameService";

function TeamDetailsPage() {
    const { teamId } = useParams();

    const [team, setTeam] = useState(null); //inital value: null
    const [games, setGames] = useState(null); //inital value: null

    //creates loading and setLoading, the value of loading or not and the func to update
    const [teamloading, setTeamLoading] = useState(true); //until not loading, it is loading
    //creates error and setError, the error and the func to update
    const [teamerror, setTeamError] = useState(null); //no error until one is found
    //creates loading and setLoading, the value of loading or not and the func to update
    const [gameloading, setGameLoading] = useState(true); //until not loading, it is loading
    //creates error and setError, the error and the func to update
    const [gameerror, setGameError] = useState(null); //no error until one is found

    const [searchParams, setSearchParams] = useSearchParams();///////////////////////////
    const selectedYear = searchParams.get("year") ?? "2026";// if null use 2026//////////////////////


    const start = 2000;
    const end = 2026;
    const yearrange = Array.from({ length: end - start + 1 }, (_, i) => start + i);


    useEffect(() => {
        //attempt to get the teams from the imported function, store as a value in data, then set the teams variable using the
        //func defined above
        async function loadTeam() {
            try{
                const data = await getTeamByID(teamId);
                setTeam(data);
            } catch (err) { //if there's an error, assign it here
                setTeamError(err.message);
            } finally { // once the try or catch is complete run this, sets loading to false because the teams are in
                setTeamLoading(false);
            }
        }

        async function loadGames() {
            try{
                const data = await getGamesByTeam(teamId, selectedYear);
                setGames(data);
            } catch (err) { //if there's an error, assign it here
                setGameError(err.message);
            } finally { // once the try or catch is complete run this, sets loading to false because the teams are in
                setGameLoading(false);
            }
        }

        loadTeam();
        loadGames();
    }, [teamId,selectedYear]);

    if (teamloading || gameloading) return <h1>Loading Team Data...</h1>
    if (teamerror || gameerror) return <h1>Error loading team data: {teamerror || gameerror}</h1>
    return(
        <div>
            <h1>{team.school}</h1>
            {team.logos?.[0] == null
                ? <p>No team logo found</p>
                : <img src={team.logos?.[0]}/>}
            {team.location.city == null
                ? <p>No team location found</p>
                : <h2>{team.location.city}, {team.location.state}</h2>}
            {games == ""
                ? <p>No games found for the {selectedYear} season</p>
                : ""}
                <label>
                    Select a Year:{' '}
                    <select value={selectedYear} onChange={(e) => setSearchParams({ year: e.target.value })}> {/*/////////////// */}
                        {yearrange.map((yearcur) => (
                            <option key={yearcur} value={`${yearcur}`}>{yearcur}</option>
                        ))}
                    </select>
                </label>
            {games.map((game) => (
                <div key={game.id}>
                    <Link to={`/games/${game.id}`}>
                        <h3>{game.homeTeam} VS {game.awayTeam}</h3>
                    </Link>
                </div>
            ))}
        </div>
    )
}

export default TeamDetailsPage;