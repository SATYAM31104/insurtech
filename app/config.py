import os
from dotenv import load_dotenv

load_dotenv()

# API Configuration
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
MONGODB_URI = os.getenv("MONGODB_URI")

# Model Configuration
DEFAULT_MODEL = "llama-3.1-8b-instant"
DEFAULT_TEMPERATURE = 0.2

# Vector Store Configuration
VECTORSTORE_PATH = "vectorstore/faiss_index"
EMBEDDING_MODEL = "sentence-transformers/all-MiniLM-L6-v2"

# Text Processing Configuration
CHUNK_SIZE = 500
CHUNK_OVERLAP = 100

# Retrieval Configuration
RETRIEVAL_K = 3

# Validation
if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY is not set in .env file")

if not MONGODB_URI:
    raise ValueError("MONGODB_URI is not set in .env file")