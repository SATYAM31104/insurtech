import { useState, useRef } from 'react';
import { uploadPDF } from '../api/chatApi';

function UploadComponent({ onUploadSuccess, currentSession }) {
    const [uploading, setUploading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileUpload = async (file) => {
        if (!file || file.type !== 'application/pdf') {
            alert('Please select a PDF file');
            return;
        }

        setUploading(true);
        try {
            const result = await uploadPDF(file);
            onUploadSuccess(result);
        } catch (error) {
            console.error('Upload failed:', error);
            alert('Upload failed. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileUpload(e.dataTransfer.files[0]);
        }
    };

    const handleFileSelect = (e) => {
        if (e.target.files && e.target.files[0]) {
            handleFileUpload(e.target.files[0]);
        }
    };

    return (
        <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.25rem', margin: 0, color: '#38bdf8' }}>
                    Upload Document
                </h2>
                {currentSession && (
                    <div style={{
                        padding: '0.5rem 1rem',
                        background: 'rgba(34, 197, 94, 0.1)',
                        border: '1px solid rgba(34, 197, 94, 0.3)',
                        borderRadius: '8px',
                        fontSize: '0.85rem',
                        color: '#22c55e'
                    }}>
                        📄 {currentSession.filename}
                    </div>
                )}
            </div>

            <div
                style={{
                    border: `2px dashed ${dragActive ? '#38bdf8' : 'rgba(255, 255, 255, 0.2)'}`,
                    borderRadius: '12px',
                    padding: '2rem',
                    textAlign: 'center',
                    background: dragActive ? 'rgba(56, 189, 248, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                    cursor: uploading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    position: 'relative'
                }}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => !uploading && fileInputRef.current?.click()}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileSelect}
                    style={{ display: 'none' }}
                    disabled={uploading}
                />

                {uploading ? (
                    <div>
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
                        <p style={{ margin: 0, color: '#38bdf8', fontWeight: '500' }}>
                            Processing PDF...
                        </p>
                    </div>
                ) : (
                    <div>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
                        <p style={{ 
                            margin: '0 0 0.5rem 0', 
                            fontSize: '1.1rem', 
                            fontWeight: '500',
                            color: '#f8fafc'
                        }}>
                            Drop your PDF here or click to browse
                        </p>
                        <p style={{ 
                            margin: 0, 
                            fontSize: '0.9rem', 
                            color: '#94a3b8' 
                        }}>
                            Upload any PDF document to start asking questions about it
                        </p>
                    </div>
                )}
            </div>

            <style>{`
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}

export default UploadComponent;