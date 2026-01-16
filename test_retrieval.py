from app.rag.retriever import load_retriever

retriever = load_retriever()

query = "What benefits are provided under this policy?"

docs = retriever.invoke(query)

print(f"Retrieved {len(docs)} documents\n")

for i, doc in enumerate(docs, start=1):
    print(f"--- Document {i} ---")
    print(doc.page_content[:500])
    print()

