import { useState, useEffect } from 'react';
import { getChatHistory } from '../api/chatApi';

function ChatHistory({ currentSession, refreshTrigger }) {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    const loadHistory = async () => {
        setLoading(true);
        try {
            const data = await getChatHistory(currentSession?.session_id, 20);
            setHistory(data || []);
        } catch (error) {
            console.error('Failed to load chat history:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadHistory();
    }, [currentSession?.session_id, refreshTrigger]);

    if (history.length === 0 && !loading) {
        return null;
    }

    return (
        <div style={{ marginBottom: '2rem' }}>
            <div 
                style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1rem', 
                    marginBottom: '1rem',
                    cursor: 'pointer'
                }}
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <h3 style={{ fontSize: '1rem', margin: 0, color: '#94a3b8' }}>
                    Chat History ({history.length})
                </h3>
                <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>
                    {isExpanded ? '▼' : '▶'} {isExpanded ? 'Hide' : 'Show'}
                </span>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        loadHistory();
                    }}
                    style={{
                        padding: '0.25rem 0.5rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '6px',
                        color: '#94a3b8',
                        cursor: 'pointer',
                        fontSize: '0.8rem'
                    }}
                >
                    🔄 Refresh
                </button>
            </div>

            {isExpanded && (
                <div style={{
                    maxHeight: '400px',
                    overflowY: 'auto',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.02)'
                }}>
                    {loading ? (
                        <div style={{ 
                            padding: '1rem', 
                            textAlign: 'center', 
                            color: '#94a3b8',
                            fontSize: '0.9rem'
                        }}>
                            Loading chat history...
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            {history.map((chat, index) => (
                                <div
                                    key={chat._id || index}
                                    style={{
                                        padding: '1rem',
                                        borderBottom: index < history.length - 1 
                                            ? '1px solid rgba(255, 255, 255, 0.05)' 
                                            : 'none'
                                    }}
                                >
                                    {/* Question */}
                                    <div style={{ marginBottom: '0.75rem' }}>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            marginBottom: '0.5rem'
                                        }}>
                                            <span style={{ fontSize: '0.9rem' }}>❓</span>
                                            <span style={{
                                                fontSize: '0.8rem',
                                                color: '#94a3b8'
                                            }}>
                                                {new Date(chat.timestamp).toLocaleString()}
                                            </span>
                                        </div>
                                        <div style={{
                                            fontSize: '0.9rem',
                                            color: '#e2e8f0',
                                            fontWeight: '500',
                                            marginLeft: '1.5rem'
                                        }}>
                                            {chat.question}
                                        </div>
                                    </div>

                                    {/* Answer */}
                                    <div>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            marginBottom: '0.5rem'
                                        }}>
                                            <span style={{ fontSize: '0.9rem' }}>🤖</span>
                                            <span style={{
                                                fontSize: '0.8rem',
                                                color: '#38bdf8'
                                            }}>
                                                AI Response
                                            </span>
                                        </div>
                                        <div style={{
                                            fontSize: '0.85rem',
                                            color: '#cbd5e1',
                                            lineHeight: '1.5',
                                            marginLeft: '1.5rem',
                                            maxHeight: '100px',
                                            overflowY: 'auto'
                                        }}>
                                            {chat.answer.length > 200 
                                                ? `${chat.answer.substring(0, 200)}...` 
                                                : chat.answer
                                            }
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default ChatHistory;