from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse
import os
import uuid
import shutil
from typing import Dict, Any

from app.ingestion.load_pdf import load_pdf
from app.ingestion.chunk_text import chunk_text
from app.ingestion.embed_store import create_dynamic_faiss_index
from app.models.document import DocumentSession

router = APIRouter()

# Store active document sessions
active_sessions: Dict[str, DocumentSession] = {}

@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    """
    Upload a PDF file and create a vector store for it.
    Returns a session_id for subsequent chat queries.
    """
    try:
        # Validate file type
        if not file.filename.endswith('.pdf'):
            raise HTTPException(status_code=400, detail="Only PDF files are allowed")
        
        # Generate unique session ID
        session_id = str(uuid.uuid4())
        
        # Create temporary directory for this session
        session_dir = f"temp_uploads/{session_id}"
        os.makedirs(session_dir, exist_ok=True)
        
        # Save uploaded file
        file_path = f"{session_dir}/{file.filename}"
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Process the PDF
        text = load_pdf(file_path)
        chunks = chunk_text(text)
        
        # Create vector store for this document
        vectorstore_path = f"{session_dir}/vectorstore"
        create_dynamic_faiss_index(chunks, vectorstore_path)
        
        # Store session info
        session = DocumentSession(
            session_id=session_id,
            filename=file.filename,
            file_path=file_path,
            vectorstore_path=vectorstore_path,
            chunk_count=len(chunks)
        )
        active_sessions[session_id] = session
        
        return {
            "session_id": session_id,
            "filename": file.filename,
            "chunk_count": len(chunks),
            "message": "PDF uploaded and processed successfully"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing PDF: {str(e)}")

@router.get("/sessions")
async def get_active_sessions():
    """Get list of active document sessions."""
    return {
        "active_sessions": [
            {
                "session_id": session.session_id,
                "filename": session.filename,
                "chunk_count": session.chunk_count,
                "created_at": session.created_at
            }
            for session in active_sessions.values()
        ]
    }

@router.delete("/sessions/{session_id}")
async def delete_session(session_id: str):
    """Delete a document session and cleanup files."""
    if session_id not in active_sessions:
        raise HTTPException(status_code=404, detail="Session not found")
    
    try:
        session = active_sessions[session_id]
        
        # Cleanup files
        session_dir = f"temp_uploads/{session_id}"
        if os.path.exists(session_dir):
            shutil.rmtree(session_dir)
        
        # Remove from active sessions
        del active_sessions[session_id]
        
        return {"message": f"Session {session_id} deleted successfully"}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error deleting session: {str(e)}")