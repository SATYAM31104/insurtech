from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.chat import router as chat_router
from app.api.upload import router as upload_router

app = FastAPI(title="InsurTech RAG Chatbot")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Force reload check
print("INFO:  InsurTech App Starting...")

app.include_router(chat_router)
app.include_router(upload_router)

@app.get("/")
def root():
    return {"message": "InsurTech backend running"}
