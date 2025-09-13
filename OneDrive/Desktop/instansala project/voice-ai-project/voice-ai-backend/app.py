from fastapi import FastAPI
from pymongo import MongoClient
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = MongoClient("mongodb://localhost:27017/")
db = client["voice_ai"]
collection = db["audio_files"]

@app.get("/api/audio")
def get_audio(lang: str):
    audio = collection.find_one({"lang": lang})
    if audio:
        return {"url": audio["url"]}
    return {"error": "Audio not found"}






