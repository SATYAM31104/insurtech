from langchain_community.vectorstores import FAISS
from langchain_community.embeddings import HuggingFaceEmbeddings
from functools import lru_cache
from typing import Optional
import os

VECTORSTORE_PATH = "vectorstore/faiss_index"

@lru_cache(maxsize=1)
def load_retriever():
    """Load the default retriever from the main vectorstore."""
    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )

    vectorstore = FAISS.load_local(
        VECTORSTORE_PATH,
        embeddings,
        allow_dangerous_deserialization=True
    )

    return vectorstore.as_retriever(search_kwargs={"k": 3})

def load_dynamic_retriever(vectorstore_path: str):
    """Load a retriever from a specific vectorstore path."""
    if not os.path.exists(vectorstore_path):
        raise FileNotFoundError(f"Vectorstore not found at {vectorstore_path}")
    
    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )

    vectorstore = FAISS.load_local(
        vectorstore_path,
        embeddings,
        allow_dangerous_deserialization=True
    )

    return vectorstore.as_retriever(search_kwargs={"k": 3})

def get_retriever(session_id: Optional[str] = None):
    """Get retriever based on session_id. If None, use default."""
    if session_id:
        vectorstore_path = f"temp_uploads/{session_id}/vectorstore"
        return load_dynamic_retriever(vectorstore_path)
    else:
        return load_retriever()

