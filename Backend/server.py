#to start the backend server 
#
#cd ~/Documents/GitHub/GameDay-Stats/Backend
#   python -m uvicorn server:app --reload
#API runs at Uvicorn running on http://127.0.0.1:8000 
#http://127.0.0.1:8000/teams lists out all teams
#http://127.0.0.1:8000/teams/38 only gives colorado stats


import json
from fastapi import FastAPI
#allows connection from port 5173 to 8000
from fastapi.middleware.cors import CORSMiddleware
from db import get_connection
from fastapi import HTTPException

#create api
app = FastAPI()
#connection between ports
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#
# TEAMS
#

#create an endpoint for all teams, GET request
@app.get("/teams")
#Executes whenever the endpoint is called
def get_teams():
    #creates the connection to the db
    with get_connection() as conn:
        #sql query, selects all teams as denoted by fetchall
        teams = conn.execute("SELECT * FROM teams ORDER BY school").fetchall()
    return teams

#create a team specific endpoint based from the teams directory, uses team_id a paramater
@app.get("/teams/{team_id}")
#Execture whenever the endpoint accessed, taking the team_id as parameter
def get_team(team_id: int):
    #returns only the team we want
    with get_connection() as conn:
        #(team_id,) needs to comma to make into a tuple
        team = conn.execute("SELECT * FROM teams WHERE id = %s", (team_id,)).fetchone()
    #throw error
    if team is None:
        raise HTTPException(status_code=404, detail="Team not found")
    return team


#
# GAMES
#
@app.get("/games")
def get_games():
    with get_connection() as conn:
        games=conn.execute("""SELECT g.*, home.school AS "homeTeam", away.school AS "awayTeam" FROM games AS g
        LEFT JOIN teams AS home ON g.home_team_id = home.id
        LEFT JOIN teams AS away ON g.away_team_id = away.id
        ORDER BY season DESC, week DESC, start_date""").fetchall()
    return games

#create a game specific endpoint based from the games directory, uses game_id a paramater
@app.get("/games/{game_id}")
#Execture whenever the endpoint accessed, taking the game_id as parameter
def get_game(game_id: int):
    with get_connection() as conn:
        game=conn.execute("""SELECT g.*, home.school AS "homeTeam", away.school AS "awayTeam" FROM games AS g
        LEFT JOIN teams AS home ON g.home_team_id = home.id
        LEFT JOIN teams AS away ON g.away_team_id = away.id
        WHERE g.id = %s""", (game_id,)).fetchone()
    if game is None:
        raise HTTPException(status_code=404, detail="Game not found")
    return game

#create a game specific endpoint based from the games directory, uses game_id a paramater
@app.get("/teams/{team_id}/games")
#Execture whenever the endpoint accessed, taking the game_id as parameter
def get_gameByTeam(team_id: int):
    with get_connection() as conn:
        game=conn.execute("""SELECT g.*, home.school AS "homeTeam", away.school AS "awayTeam" FROM games AS g
        LEFT JOIN teams AS home ON g.home_team_id = home.id
        LEFT JOIN teams AS away ON g.away_team_id = away.id
        WHERE home_team_id = %s OR away_team_id = %s""", (team_id,team_id)).fetchall()
    return game