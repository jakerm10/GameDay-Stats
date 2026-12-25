import json

#Print the directory, helped to find the path to the files to load
#import os
#print(os.getcwd())

with open("Backend/data/teams.json", "r") as file:
    dataTeams = json.load(file)

with open("Backend/data/2026games.json", "r") as file:
    dataGames = json.load(file)

for team in dataTeams:
    if team["classification"]=="fbs" or team["classification"]=="fcs":
        print(team["school"])

for team in dataTeams:
    print(team["classification"])

for game in dataGames:
    if game["highlights"]!="":
        print(game["highlights"])