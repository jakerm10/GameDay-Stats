#puts the data into the db
#cd /Users/jake/Documents/GitHub/GameDay-Stats/Backend && python load_data.py
#

from psycopg.types.json import Jsonb
from db import get_connection
import json

with open("data/teams.json", "r") as file:
    teams = json.load(file)

games = []
for year in range(2000, 2027):
    with open(f"data/{year}games.json", "r") as file:
        games += json.load(file)

with get_connection() as conn:  # commits if the block succeeds, if it fails doesn' commit
    for team in teams: #loop through all teams
        conn.execute(
            #insert the json data (below) into db cols (above), 
            #DO UPDATE updates the rows when the id is already in rather than creating a new one, excluded is the overwrite phase
            #new ids are inserted, exisiting ones get overwritten when called again
            """INSERT INTO teams (id, school, mascot, abbreviation, alternate_names, conference, division, 
            classification, color, alternate_color, logos, twitter, location)
               VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
               ON CONFLICT (id) DO UPDATE
               SET school = EXCLUDED.school, mascot = EXCLUDED.mascot, abbreviation = EXCLUDED.abbreviation,
               alternate_names = EXCLUDED.alternate_names, conference = EXCLUDED.conference, division = EXCLUDED.division,
               classification = EXCLUDED.classification, color = EXCLUDED.color, alternate_color = EXCLUDED.alternate_color,
               logos = EXCLUDED.logos, twitter = EXCLUDED.twitter, location = EXCLUDED.location""",
            (team["id"], team["school"], team["mascot"], team["abbreviation"], team["alternateNames"], team["conference"], 
             team["division"], team["classification"], team["color"], team["alternateColor"], team["logos"], team["twitter"], 
             Jsonb(team["location"])),
        )

    for game in games: #loop through all games, has to be after teams because home_team_id and away_team_id reference teams
        conn.execute(
            #same pattern as teams, highlights/homeTeam/awayTeam are skipped because there are no cols for them
            """INSERT INTO games (id, season, week, season_type, start_date, start_time_TBD, completed, neutral_site,
            conference_game, attendance, venue_id, venue_name,
            home_team_id, home_classification, home_conference, home_points, home_line_scores,
            home_postgame_win_probability, home_pregame_elo, home_postgame_elo,
            away_team_id, away_classification, away_conference, away_points, away_line_scores,
            away_postgame_win_probability, away_pregame_elo, away_postgame_elo,
            excitement_index, notes, playoff)
               VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s,
               %s, %s, %s, %s, %s, %s)
               ON CONFLICT (id) DO UPDATE
               SET season = EXCLUDED.season, week = EXCLUDED.week, season_type = EXCLUDED.season_type,
               start_date = EXCLUDED.start_date, start_time_TBD = EXCLUDED.start_time_TBD, completed = EXCLUDED.completed,
               neutral_site = EXCLUDED.neutral_site, conference_game = EXCLUDED.conference_game, attendance = EXCLUDED.attendance,
               venue_id = EXCLUDED.venue_id, venue_name = EXCLUDED.venue_name,
               home_team_id = EXCLUDED.home_team_id, home_classification = EXCLUDED.home_classification,
               home_conference = EXCLUDED.home_conference, home_points = EXCLUDED.home_points,
               home_line_scores = EXCLUDED.home_line_scores, home_postgame_win_probability = EXCLUDED.home_postgame_win_probability,
               home_pregame_elo = EXCLUDED.home_pregame_elo, home_postgame_elo = EXCLUDED.home_postgame_elo,
               away_team_id = EXCLUDED.away_team_id, away_classification = EXCLUDED.away_classification,
               away_conference = EXCLUDED.away_conference, away_points = EXCLUDED.away_points,
               away_line_scores = EXCLUDED.away_line_scores, away_postgame_win_probability = EXCLUDED.away_postgame_win_probability,
               away_pregame_elo = EXCLUDED.away_pregame_elo, away_postgame_elo = EXCLUDED.away_postgame_elo,
               excitement_index = EXCLUDED.excitement_index, notes = EXCLUDED.notes, playoff = EXCLUDED.playoff""",
            (game["id"], game["season"], game["week"], game["seasonType"], game["startDate"], game["startTimeTBD"], game["completed"], game["neutralSite"],
             game["conferenceGame"], game["attendance"], game["venueId"], game["venue"],
             game["homeId"], game["homeClassification"], game["homeConference"], game["homePoints"], game["homeLineScores"],
             game["homePostgameWinProbability"], game["homePregameElo"], game["homePostgameElo"],
             game["awayId"], game["awayClassification"], game["awayConference"], game["awayPoints"], game["awayLineScores"],
             game["awayPostgameWinProbability"], game["awayPregameElo"], game["awayPostgameElo"],
             game["excitementIndex"], game["notes"],
             Jsonb(game["playoff"]) if game["playoff"] is not None else None), #most games have no playoff info, keep those NULL
        )
