import json

#Print the directory, helped to find the path to the files to load
#import os
#print(os.getcwd())

with open("Backend/data/teams.json", "r") as file:
    data = json.load(file)

for team in data:
    if team["classification"]=="fbs" or team["classification"]=="fcs":
        print(team["school"])
