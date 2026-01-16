import { useState } from 'react';

function CustomQuestion({ onSubmit, loading }) {
    const [question, setQuestion] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (question.trim() && !loading) {
            onSubmit(question.trim());
            setQuestion('');
        }
    };

    return (
        <div style={{ marginTop: '1.5rem' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.75rem' }}>
                <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask your own question about the document..."
                    disabled={loading}
                    style={{
                        flex: 1,
                        padding: '0.75rem 1rem',
                        borderRadius: '12px',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        background: 'rgba(255, 255, 255, 0.05)',
                        color: '#f8fafc',
                        fontSize: '0.95rem',
                        outline: 'none',
                        transition: 'all 0.3s ease'
                    }}
                    onFocus={(e) => {
                        e.target.style.borderColor = 'rgba(56, 189, 248, 0.5)';
                        e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                    }}
                    onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                        e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                    }}
                />
                <button
                    type="submit"
                    disabled={!question.trim() || loading}
                    style={{
                        padding: '0.75rem 1.5rem',
                        borderRadius: '12px',
                        border: 'none',
                        background: question.trim() && !loading 
                            ? 'linear-gradient(135deg, #38bdf8, #0ea5e9)' 
                            : 'rgba(255, 255, 255, 0.1)',
                        color: question.trim() && !loading ? '#ffffff' : '#94a3b8',
                        cursor: question.trim() && !loading ? 'pointer' : 'not-allowed',
                        fontSize: '0.95rem',
                        fontWeight: '500',
                        transition: 'all 0.3s ease'
                    }}
                >
                    {loading ? '...' : 'Ask'}
                </button>
            </form>
        </div>
    );
}

export default CustomQuestion;