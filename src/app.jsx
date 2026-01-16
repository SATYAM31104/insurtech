import { useState } from "react";
import QuestionToggle from "./components/questions";
import AnswerBox from "./components/answer";
import UploadComponent from "./components/upload";
import SessionManager from "./components/sessionManager";
import CustomQuestion from "./components/customQuestion";
import ChatHistory from "./components/chatHistory";
import { askQuestion } from "./api/chatApi";

export default function App() {
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);
    const [currentSession, setCurrentSession] = useState(null);
    const [historyRefreshTrigger, setHistoryRefreshTrigger] = useState(0);

    const handleQuestionSelect = async (question) => {
        setLoading(true);
        setAnswer("");
        try {
            const data = await askQuestion(question, currentSession?.session_id);
            setAnswer(data.answer);
            // Trigger history refresh after new question
            setHistoryRefreshTrigger(prev => prev + 1);
        } catch (error) {
            console.error(error);
            setAnswer("Failed to connect to the backend. Please ensure the server is running and your MongoDB IP whitelist is configured.");
        } finally {
            setLoading(false);
        }
    };

    const handleUploadSuccess = (uploadResult) => {
        setCurrentSession(uploadResult);
        setAnswer("");
        setHistoryRefreshTrigger(prev => prev + 1);
        alert(`PDF uploaded successfully! You can now ask questions about "${uploadResult.filename}"`);
    };

    const handleSessionSelect = (session) => {
        setCurrentSession(session);
        setAnswer("");
        setHistoryRefreshTrigger(prev => prev + 1);
    };

    const handleSessionDelete = () => {
        setCurrentSession(null);
        setAnswer("");
        setHistoryRefreshTrigger(prev => prev + 1);
    };

    const handleUseDefault = () => {
        setCurrentSession(null);
        setAnswer("");
        setHistoryRefreshTrigger(prev => prev + 1);
    };

    return (
        <div className="container">
            <header>
                <h1>InsurTech RAG BOT</h1>
                <p className="subtitle">
                    {currentSession 
                        ? `Chatting with: ${currentSession.filename}` 
                        : "Upload your own PDF or use the default insurance policy"
                    }
                </p>
            </header>

            <main className="glass-card">
                {/* Upload Section */}
                <UploadComponent 
                    onUploadSuccess={handleUploadSuccess}
                    currentSession={currentSession}
                />

                {/* Session Manager */}
                <SessionManager 
                    currentSession={currentSession}
                    onSessionSelect={handleSessionSelect}
                    onSessionDelete={handleSessionDelete}
                />

                {/* Document Source Toggle */}
                <div style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <button
                            onClick={handleUseDefault}
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '8px',
                                border: `1px solid ${!currentSession ? '#38bdf8' : 'rgba(255, 255, 255, 0.1)'}`,
                                background: !currentSession ? 'rgba(56, 189, 248, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                                color: !currentSession ? '#38bdf8' : '#94a3b8',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                fontWeight: '500'
                            }}
                        >
                            📋 Use Default Policy
                        </button>
                        {currentSession && (
                            <div style={{
                                padding: '0.5rem 1rem',
                                background: 'rgba(34, 197, 94, 0.1)',
                                border: '1px solid rgba(34, 197, 94, 0.3)',
                                borderRadius: '8px',
                                fontSize: '0.9rem',
                                color: '#22c55e',
                                fontWeight: '500'
                            }}>
                                📄 Using: {currentSession.filename}
                            </div>
                        )}
                    </div>
                </div>

                {/* Chat History */}
                <ChatHistory 
                    currentSession={currentSession}
                    refreshTrigger={historyRefreshTrigger}
                />

                {/* Questions Section */}
                <section>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#38bdf8' }}>
                        Ask a Question
                    </h2>
                    <QuestionToggle onSelect={handleQuestionSelect} />
                    <CustomQuestion onSubmit={handleQuestionSelect} loading={loading} />
                </section>

                {/* Answer Section */}
                <section className="answer-section">
                    <AnswerBox answer={answer} loading={loading} />
                </section>
            </main>

            <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Built with FastAPI, LangChain & Vite
            </footer>
        </div>
    );
}