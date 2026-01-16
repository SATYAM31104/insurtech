from pydantic import BaseModel, Field
from typing import Any, List, Optional
from datetime import datetime, timezone

class Chat(BaseModel):
    question: str
    answer: str
    tags: Any
    session_id: Optional[str] = None
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
