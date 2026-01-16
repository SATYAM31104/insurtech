from pydantic import BaseModel
from datetime import datetime, timezone
from typing import Optional

class DocumentSession(BaseModel):
    session_id: str
    filename: str
    file_path: str
    vectorstore_path: str
    chunk_count: int
    created_at: datetime = datetime.now(timezone.utc)
    
class ChatRequest(BaseModel):
    question: str
    session_id: Optional[str] = None  # If None, use default vectorstore