//connect from the python api

//store the api url
const API_URL = "http://127.0.0.1:8000";

//asynch because we don't want the website to be stuck waiting for the data, should load even when the data is absent
export async function getTeams() {
    //request the data from the backend
    const response = await fetch(`${API_URL}/teams`);
    if (!response.ok) {
        throw new Error("Failed to fetch teams");
    }
    //convert the json to js data and return it
    return await response.json();
}

export async function getTeamByID(teamId) {
    const response = await fetch(`${API_URL}/teams/${teamId}`);
    if (!response.ok) {
        throw new Error("Failed to fetch team data");
    }
    //convert the json to js data and return it
    return await response.json();
}