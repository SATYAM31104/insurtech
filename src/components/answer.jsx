function AnswerBox({ answer, loading }) {
    if (loading) {
        return (
            <div style={{
                marginTop: "2rem",
                padding: "2rem",
                textAlign: "center",
                color: "#38bdf8"
            }}>
                <div style={{
                    display: "inline-block",
                    width: "2rem",
                    height: "2rem",
                    border: "3px solid rgba(56, 189, 248, 0.3)",
                    borderTopColor: "#38bdf8",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite",
                    marginBottom: "1rem"
                }}></div>
                <p style={{ margin: 0, fontWeight: "500" }}>Analyzing policy documents...</p>
                <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
            </div>
        );
    }

    if (!answer) {
        return null;
    }

    return (
        <div style={{
            marginTop: "2rem",
            padding: "2rem",
            background: "rgba(255, 255, 255, 0.03)",
            borderRadius: "16px",
            border: "1px solid rgba(255, 255, 255, 0.05)",
            animation: "fadeIn 0.4s ease-out"
        }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "1.25rem", gap: "0.5rem" }}>
                <div style={{ width: "8px", height: "24px", background: "#38bdf8", borderRadius: "4px" }}></div>
                <h3 style={{ margin: 0, fontSize: "1.25rem", color: "#f8fafc" }}>Policy Analysis</h3>
            </div>
            <p style={{
                lineHeight: "1.7",
                fontSize: "1.1rem",
                color: "#cbd5e1",
                margin: 0,
                whiteSpace: "pre-wrap"
            }}>
                {answer}
            </p>
        </div>
    );
}

export default AnswerBox;