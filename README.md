# 🏥 InsurTech RAG Chatbot

An intelligent document Q&A system powered by RAG (Retrieval-Augmented Generation) that allows users to upload PDF documents and ask questions about them.

## ✨ Features

- 📄 **PDF Upload**: Upload any PDF document and create a searchable knowledge base
- 💬 **Intelligent Q&A**: Ask questions and get accurate answers based on document content
- 🔍 **Vector Search**: Fast similarity search using FAISS
- 🤖 **AI-Powered**: Uses Llama 3.1 via Groq API for natural language understanding
- 📊 **Entity Extraction**: Automatically extracts key entities from documents
- 💾 **Chat History**: Stores and displays conversation history
- 🔄 **Session Management**: Manage multiple document sessions simultaneously
- 🎨 **Modern UI**: Beautiful, responsive React interface

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- React + Vite
- Axios for API calls
- Modern CSS with glassmorphism effects

**Backend:**
- FastAPI (Python web framework)
- LangChain (RAG orchestration)
- FAISS (Vector similarity search)
- MongoDB (Chat history storage)
- PyMuPDF (PDF text extraction)
- HuggingFace Transformers (Text embeddings)
- Groq API (LLM inference)

### System Flow

```
User uploads PDF → Text extraction → Chunking → Vector embeddings → FAISS index
                                                                          ↓
User asks question → Vector search → Retrieve relevant chunks → LLM → Answer
```

## 🚀 Getting Started

### Prerequisites

- Python 3.8+
- Node.js 16+
- MongoDB Atlas account (or local MongoDB)
- Groq API key

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/insurtech-rag-chatbot.git
cd insurtech-rag-chatbot
```

2. **Set up Python environment**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

3. **Set up Node.js dependencies**
```bash
npm install
```

4. **Configure environment variables**

Create a `.env` file in the root directory:
```env
GROQ_API_KEY=your_groq_api_key_here
MONGODB_URI=your_mongodb_connection_string_here
```

5. **Create necessary directories**
```bash
mkdir -p temp_uploads
mkdir -p vectorstore/faiss_index
mkdir -p data/raw_pdfs
```

### Running the Application

1. **Start the backend server**
```bash
uvicorn app.main:app --reload
```
Backend will run on `http://127.0.0.1:8000`

2. **Start the frontend development server**
```bash
npm run dev
```
Frontend will run on `http://localhost:5173`

3. **Open your browser**
Navigate to `http://localhost:5173`

## 📖 Usage

### Upload a Document
1. Drag and drop a PDF file onto the upload area, or click to browse
2. Wait for the document to be processed
3. A session ID will be created for your document

### Ask Questions
1. Use preset question buttons for quick queries
2. Or type your own custom questions
3. Get AI-powered answers based on your document

### Manage Sessions
- View all active document sessions
- Switch between different documents
- Delete sessions when done

### View Chat History
- Click "Chat History" to expand
- See all previous questions and answers
- Filter by document session

## 🔧 Configuration

### Adjust Chunk Size
Edit `app/config.py`:
```python
CHUNK_SIZE = 500      # Characters per chunk
CHUNK_OVERLAP = 100   # Overlap between chunks
```

### Change Retrieval Settings
Edit `app/config.py`:
```python
RETRIEVAL_K = 3  # Number of chunks to retrieve
```

### Modify LLM Settings
Edit `app/rag/qa_chain.py`:
```python
llm = ChatGroq(
    model="llama-3.1-8b-instant",
    temperature=0.2  # Lower = more focused, Higher = more creative
)
```

## 📁 Project Structure

```
insurtech-rag-chatbot/
├── app/
│   ├── api/
│   │   ├── chat.py          # Chat endpoints
│   │   └── upload.py        # Upload endpoints
│   ├── db/
│   │   └── mongo.py         # MongoDB connection
│   ├── ingestion/
│   │   ├── load_pdf.py      # PDF text extraction
│   │   ├── chunk_text.py    # Text chunking
│   │   └── embed_store.py   # Vector embeddings
│   ├── models/
│   │   ├── chat.py          # Chat data models
│   │   └── document.py      # Document models
│   ├── rag/
│   │   ├── qa_chain.py      # Q&A logic
│   │   ├── retriever.py     # Vector retrieval
│   │   └── tagger.py        # Entity extraction
│   ├── config.py            # Configuration
│   └── main.py              # FastAPI app
├── src/
│   ├── api/
│   │   └── chatApi.js       # API client
│   ├── components/
│   │   ├── upload.jsx       # Upload component
│   │   ├── questions.jsx    # Question buttons
│   │   ├── customQuestion.jsx
│   │   ├── answer.jsx       # Answer display
│   │   ├── chatHistory.jsx  # History display
│   │   └── sessionManager.jsx
│   ├── app.jsx              # Main app
│   └── main.jsx             # Entry point
├── data/
│   └── raw_pdfs/            # Source PDFs
├── temp_uploads/            # User uploads
├── vectorstore/             # Default vector store
├── requirements.txt         # Python dependencies
├── package.json             # Node dependencies
└── README.md
```

## 🔐 Security Notes

- The `.env` file is excluded from git (contains API keys)
- CORS is configured for development (update for production)
- User uploads are stored in `temp_uploads/` (can be cleaned up)
- MongoDB connection uses TLS/SSL

## 🚀 Deployment

### Backend (FastAPI)
- Deploy to: Heroku, Railway, Render, or AWS
- Set environment variables in platform settings
- Use production ASGI server (Gunicorn + Uvicorn)

### Frontend (React)
- Build: `npm run build`
- Deploy to: Vercel, Netlify, or AWS S3
- Update API URL in production

### Database
- Use MongoDB Atlas for production
- Configure IP whitelist
- Enable authentication

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- LangChain for RAG framework
- Groq for fast LLM inference
- HuggingFace for embedding models
- FastAPI for the excellent web framework

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

Built with ❤️ using FastAPI, LangChain, and React