import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
//import the function defined in the teamService file so the code doesn't need to be reused everytime
import { getGames } from "../services/gameService";

function GamesPage() {
  //useState allows data to be updated overtime and have impact on the site
  //creates teams and setTeams, the data and the func to update the teams
  const [games, setGames] = useState([]); //inital value: empty
  //creates loading and setLoading, the value of loading or not and the func to update
  const [loading, setLoading] = useState(true); //until not loading, it is loading
  //creates error and setError, the error and the func to update
  const [error, setError] = useState(null); //no error until one is found

  const [selectedYear, setSelectedYear] = useState('2026');


  const start = 2000;
  const end = 2026;
  const yearrange = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  //after render run
  useEffect(() => {
    //create the function asynch because the page should still load even if the teams haven't loaded in yet
    async function loadGames() {
      //attempt to get the teams from the imported function, store as a value in data, then set the teams variable using the
      //func defined above
      try {
        const data = await getGames(selectedYear);
        setGames(data);
      } catch (err) { //if there's an error, assign it here
        setError(err.message);
      } finally { // once the try or catch is complete run this, sets loading to false because the teams are in
        setLoading(false);
      }
    }
    //call the function just defined
    loadGames();
  }, [selectedYear]); //[] tells to run when first mounts rather than after every render

  //return statements
  if (loading) return <h1>Loading Games...</h1>
  if (error) return <h1>Error loading games: {error}</h1>
  return(
    <div>
      <h2>College Football Games</h2>
      {games == ""
        ? <p>No games found for the {selectedYear} season</p>
        : ""}
        <label>
            Select a Year:{' '}
            <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
                {yearrange.map((yearcur) => (
                    <option key={yearcur} value={`${yearcur}`}>{yearcur}</option>
                ))}
            </select>
        </label>
      {/*map creates an instance of all the items in the array, for all elements in the team variable do the following*/}
      {games.map((game) =>(
        <div key={game.id}> {/*Creates the unique identifier for each instance*/}
            {game.playoff != null
                ? 
                <Link to={`/games/${game.id}`}> {/*Creates a link between pages, dynamically takes in the teamid*/}
                    <h3>{game.homeTeam} VS {game.awayTeam}*</h3>
                </Link>
                :
                <Link to={`/games/${game.id}`}> {/*Creates a link between pages, dynamically takes in the teamid*/}
                    <h3>{game.homeTeam} VS {game.awayTeam}</h3>
                </Link>
            }
        </div>
      ))}
    </div>
  )
}

export default GamesPage;