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

#load data
with open("data/teams.json", "r") as file:
    teams = json.load(file)

#create an endpoint for all teams, GET request
@app.get("/teams")
#Executes whenever the endpoint is called
def get_teams():
    return teams

#create a team specific endpoint based from the teams directory, uses team_id a paramater
@app.get("/teams/{team_id}")
#Execture whenever the endpoint accessed, taking the team_id as parameter
def get_team(team_id: int):
    #returns only the team we want
    for team in teams:
        if team["id"]==team_id:
            return team
    #throw error
    return {"error": "Team ID not found"}


#
# GAMES
#

with open("data/2026games.json", "r") as file:
    games = json.load(file)

@app.get("/games")
def get_games():
    return games

#create a game specific endpoint based from the games directory, uses game_id a paramater
@app.get("/games/{game_id}")
#Execture whenever the endpoint accessed, taking the game_id as parameter
def get_game(game_id: int):
    #returns only the game we want
    for game in games:
        if game["id"]==game_id:
            return game
    #throw error
    return {"error": "Game ID not found"}

#create a game specific endpoint based from the games directory, uses game_id a paramater
@app.get("/teams/{team_id}/games")
#Execture whenever the endpoint accessed, taking the game_id as parameter
def get_gameByTeam(team_id: int):
    #returns only the game we want
    team_games=[]
    for game in games:
        if game["homeId"]==team_id or game["awayId"]==team_id:
            team_games.append(game)
    return team_games
    #throw error
    return {"error": "Game ID not found"}