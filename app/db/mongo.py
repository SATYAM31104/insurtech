import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv(override=True)

MONGO_URI = os.getenv("MONGODB_URI")

if not MONGO_URI:
    raise ValueError("MONGODB_URI is not set in .env file")

import certifi
client = AsyncIOMotorClient(MONGO_URI, tlsCAFile=certifi.where())
db = client.insurtech

chat_collection = db.chat_history
