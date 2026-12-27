import requests 
import os
from dotenv import load_dotenv
import json

#Load key from the env
load_dotenv()
CFBD_API_KEY=os.getenv("CFBD_API_KEY")

#Change to True if want to reupdate the data
GETDATA=False

if(GETDATA):
    for yearpar in range(2024,2025):
        #api path
        url="https://api.collegefootballdata.com/games"
        headers = {
            "Authorization": f"Bearer {CFBD_API_KEY}"
        }
        #any parameters needed
        params = {
            "year":yearpar
        }
        #what the api returns
        response = requests.get(
            url,
            headers=headers,
            params=params
        )
        #if the api call was successful
        if response.status_code == 200:
            #store the data from the api in an object
            data = response.json()
            #take the data and (W)rite to the file
            with open(f"{yearpar}games.json", "w") as file:
                json.dump(data, file, indent=4)
            print(data)
        #error
        else:
            print("Error:", response.status_code)
            print(response.text)