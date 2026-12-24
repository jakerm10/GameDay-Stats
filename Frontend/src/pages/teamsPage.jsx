import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
//import the function defined in the teamService file so the code doesn't need to be reused everytime
import { getTeams } from "../services/teamService";

function TeamsPage() {
  //useState allows data to be updated overtime and have impact on the site
  //creates teams and setTeams, the data and the func to update the teams
  const [teams, setTeams] = useState([]); //inital value: empty
  //creates loading and setLoading, the value of loading or not and the func to update
  const [loading, setLoading] = useState(true); //until not loading, it is loading
  //creates error and setError, the error and the func to update
  const [error, setError] = useState(null); //no error until one is found

  //after render run
  useEffect(() => {
    //create the function asynch because the page should still load even if the teams haven't loaded in yet
    async function loadTeams() {
      //attempt to get the teams from the imported function, store as a value in data, then set the teams variable using the
      //func defined above
      try {
        const data = await getTeams();
        setTeams(data);
      } catch (err) { //if there's an error, assign it here
        setError(err.message);
      } finally { // once the try or catch is complete run this, sets loading to false because the teams are in
        setLoading(false);
      }
    }
    //call the function just defined
    loadTeams();
  }, []); //[] tells to run when first mounts rather than after every render

  //return statements
  if (loading) return <h1>Loading Teams...</h1>
  if (error) return <h1>Error loading teams: {error}</h1>
  return(
    <div>
      <h1>Gameday Stats</h1>
      <h2>College Football Teams</h2>
      {/*map creates an instance of all the items in the array, for all elements in the team variable do the following*/}
      {teams.map((team) =>(
        <div key={team.id}> {/*Creates the unique identifier for each instance*/}
            <Link to={`/teams/${team.id}`}> {/*Creates a link between pages, dynamically takes in the teamid*/}
                <h3>{team.school}</h3>
            </Link>
        </div>
      ))}
    </div>
  )
}

export default TeamsPage;