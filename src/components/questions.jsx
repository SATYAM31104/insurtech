const PRESET_QUESTIONS = [
    { label: "Document Summary", question: "What is this document about? Give me a summary." },
    { label: "Key Points", question: "What are the main key points in this document?" },
    { label: "Important Details", question: "What are the most important details I should know?" },
    { label: "Benefits/Features", question: "What benefits or features are mentioned in this document?" },
    { label: "Simple Explanation", question: "Explain this document in simple words" }
];

function QuestionToggle({ onSelect }) {
    return (
        <div style={{
            display: "flex",
            gap: "0.75rem",
            flexWrap: "wrap",
            marginBottom: "2rem"
        }}>
            {PRESET_QUESTIONS.map((item, index) => (
                <button
                    key={index}
                    onClick={() => onSelect(item.question)}
                    style={{
                        padding: "0.75rem 1.25rem",
                        borderRadius: "12px",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        background: "rgba(255, 255, 255, 0.05)",
                        color: "#e2e8f0",
                        cursor: "pointer",
                        fontSize: "0.95rem",
                        fontWeight: "500",
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
                    }}
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
}

export default QuestionToggle;
