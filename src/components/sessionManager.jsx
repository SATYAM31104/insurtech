import { useState, useEffect } from 'react';
import { getActiveSessions, deleteSession } from '../api/chatApi';

function SessionManager({ currentSession, onSessionSelect, onSessionDelete }) {
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(false);

    const loadSessions = async () => {
        setLoading(true);
        try {
            const data = await getActiveSessions();
            setSessions(data.active_sessions || []);
        } catch (error) {
            console.error('Failed to load sessions:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteSession = async (sessionId) => {
        if (!confirm('Are you sure you want to delete this session?')) return;
        
        try {
            await deleteSession(sessionId);
            setSessions(sessions.filter(s => s.session_id !== sessionId));
            if (currentSession?.session_id === sessionId) {
                onSessionDelete();
            }
        } catch (error) {
            console.error('Failed to delete session:', error);
            alert('Failed to delete session');
        }
    };

    useEffect(() => {
        loadSessions();
    }, []);

    if (sessions.length === 0 && !loading) {
        return null;
    }

    return (
        <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1rem', margin: 0, color: '#94a3b8' }}>
                    Active Sessions
                </h3>
                <button
                    onClick={loadSessions}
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

            {loading ? (
                <div style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Loading sessions...</div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {sessions.map((session) => (
                        <div
                            key={session.session_id}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '0.75rem',
                                background: currentSession?.session_id === session.session_id 
                                    ? 'rgba(56, 189, 248, 0.1)' 
                                    : 'rgba(255, 255, 255, 0.03)',
                                border: `1px solid ${currentSession?.session_id === session.session_id 
                                    ? 'rgba(56, 189, 248, 0.3)' 
                                    : 'rgba(255, 255, 255, 0.05)'}`,
                                borderRadius: '8px',
                                cursor: 'pointer'
                            }}
                            onClick={() => onSessionSelect(session)}
                        >
                            <div>
                                <div style={{ 
                                    fontSize: '0.9rem', 
                                    fontWeight: '500',
                                    color: '#f8fafc',
                                    marginBottom: '0.25rem'
                                }}>
                                    📄 {session.filename}
                                </div>
                                <div style={{ 
                                    fontSize: '0.8rem', 
                                    color: '#94a3b8' 
                                }}>
                                    {session.chunk_count} chunks • {new Date(session.created_at).toLocaleDateString()}
                                </div>
                            </div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteSession(session.session_id);
                                }}
                                style={{
                                    padding: '0.25rem 0.5rem',
                                    background: 'rgba(239, 68, 68, 0.1)',
                                    border: '1px solid rgba(239, 68, 68, 0.3)',
                                    borderRadius: '4px',
                                    color: '#ef4444',
                                    cursor: 'pointer',
                                    fontSize: '0.8rem'
                                }}
                            >
                                🗑️
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SessionManager;