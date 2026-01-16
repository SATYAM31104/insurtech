from app.ingestion.load_pdf import load_pdf
from app.ingestion.chunk_text import chunk_text

PDF_PATH = "data/raw_pdfs/policy.pdf"

text = load_pdf(PDF_PATH)
chunks = chunk_text(text)

print("TOTAL CHUNKS:", len(chunks))
print("\n--- SAMPLE CHUNK ---\n")
print(chunks[2][:1000])

