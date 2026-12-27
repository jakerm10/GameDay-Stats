const API_URL = "http://127.0.0.1:8000";

export async function getGames(season) {
    //request the data from the backend
    const response = await fetch(`${API_URL}/games?season=${season}`);
    if (!response.ok) {
        throw new Error("Failed to fetch games");
    }
    //convert the json to js data and return it
    return await response.json();
}

export async function getGameByID(gameId) {
    const response = await fetch(`${API_URL}/games/${gameId}`);
    if (!response.ok) {
        throw new Error("Failed to fetch game data");
    }
    //convert the json to js data and return it
    return await response.json();
}

export async function getGamesByTeam(teamId, season) {
    const response = await fetch(`${API_URL}/teams/${teamId}/games?season=${season}`);
    if (!response.ok) {
        throw new Error("Failed to fetch game data");
    }
    //convert the json to js data and return it
    return await response.json();
}