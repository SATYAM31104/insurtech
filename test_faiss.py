from app.ingestion.load_pdf import load_pdf
from app.ingestion.chunk_text import chunk_text
from app.ingestion.embed_store import create_faiss_index

PDF_PATH = "data/raw_pdfs/policy.pdf"

print("Loading PDF...")
text = load_pdf(PDF_PATH)

print("Chunking text...")
chunks = chunk_text(text)

print(f"Creating FAISS index from {len(chunks)} chunks...")
vectorstore = create_faiss_index(chunks)

print("FAISS index created and saved successfully ✅")

