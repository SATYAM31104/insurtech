import os
import asyncio
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from app.rag.retriever import get_retriever
from app.rag.tagger import tag_insurance_entities_async
from typing import Optional

load_dotenv()

llm = ChatGroq(
    model="llama-3.1-8b-instant",
    temperature=0.2,
    api_key=os.getenv("GROQ_API_KEY")
)

async def answer_question(query: str, session_id: Optional[str] = None):
    """
    Answer a question using either a specific document session or the default vectorstore.
    """
    try:
        # Get the appropriate retriever
        retriever = get_retriever(session_id)

        # Retrieve relevant document chunks
        docs = await retriever.ainvoke(query)
        context = "\n\n".join(doc.page_content for doc in docs)

        # Prepare Prompt
        prompt = f"""
You are a helpful document assistant.
Answer the user's question based on the provided document context.
Explain in SIMPLE, user-friendly language.

IMPORTANT: Do not use any bold formatting (** or __) in your response. Use plain text only.

Document Context:
{context}

User Question:
{query}

Answer clearly and concisely in plain text:
"""

        # Run Tagging and Answering in PARALLEL
        answer_res, tags_res = await asyncio.gather(
            llm.ainvoke(prompt),
            tag_insurance_entities_async(context)
        )

        return {
            "answer": answer_res.content,
            "tags": tags_res,
            "session_id": session_id
        }
        
    except FileNotFoundError as e:
        return {
            "answer": "Sorry, the document session was not found. Please upload a document first.",
            "tags": {},
            "error": str(e)
        }
    except Exception as e:
        return {
            "answer": "Sorry, I encountered an error while processing your question.",
            "tags": {},
            "error": str(e)
        }

