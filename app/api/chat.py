from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from datetime import datetime, timezone
import json
from typing import Optional

from app.rag.qa_chain import answer_question
from app.db.mongo import chat_collection
from app.models.chat import Chat
from app.models.document import ChatRequest

router = APIRouter()

@router.post("/chat")
async def chat(req: ChatRequest):
    try:
        # Answer question with optional session_id
        result = await answer_question(req.question, req.session_id)

        # Handle potential errors
        if "error" in result:
            raise HTTPException(status_code=500, detail=result["error"])

        tags_data = result["tags"]
        if isinstance(tags_data, str):
            try:
                start_idx = tags_data.find('{')
                end_idx = tags_data.rfind('}')
                if start_idx != -1 and end_idx != -1:
                    json_str = tags_data[start_idx:end_idx+1]
                    tags_data = json.loads(json_str)
                else:
                    cleaned_tags = tags_data.strip().replace("```json", "").replace("```", "")
                    tags_data = json.loads(cleaned_tags)
            except (json.JSONDecodeError, ValueError):
                print(f"DEBUG: Failed to parse tags JSON: {tags_data[:100]}...")
                tags_data = {}

        # Create chat entry
        chat_entry = Chat(
            question=req.question,
            answer=result["answer"],
            tags=tags_data,
            session_id=req.session_id,
            timestamp=datetime.now(timezone.utc)
        )

        # Save to MongoDB
        try:
            await chat_collection.insert_one(chat_entry.model_dump())
        except Exception as mongo_err:
            print(f"DATABASE ERROR: {mongo_err}")

        return {
            "answer": result["answer"],
            "tags": tags_data,
            "session_id": req.session_id
        }

    except Exception as e:
        print(f"CHAT ERROR: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history")
async def get_history(limit: int = 10, session_id: Optional[str] = None):
    try:
        # Build query filter
        query_filter = {}
        if session_id:
            query_filter["session_id"] = session_id
            
        cursor = chat_collection.find(query_filter).sort("timestamp", -1).limit(limit)
        chats = []

        async for doc in cursor:
            doc["_id"] = str(doc["_id"]) 
            chats.append(doc)

        return chats
    except Exception as e:
        print(f"HISTORY ERROR: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch history")

