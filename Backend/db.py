#Connect to the postgres db

import os
import psycopg
from psycopg.rows import dict_row
from dotenv import load_dotenv

load_dotenv()

def get_connection():
    # dict_row returns each row as a dict instead of a tuple
    return psycopg.connect(os.getenv("DATABASE_URL"), row_factory=dict_row)