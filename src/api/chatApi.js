import axios from 'axios';

const api_url = "http://127.0.0.1:8000";

export const askQuestion = async (question, sessionId = null) => {
    const payload = { question };
    if (sessionId) {
        payload.session_id = sessionId;
    }
    const response = await axios.post(`${api_url}/chat`, payload);
    return response.data;
};

export const uploadPDF = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await axios.post(`${api_url}/upload`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const getActiveSessions = async () => {
    const response = await axios.get(`${api_url}/sessions`);
    return response.data;
};

export const deleteSession = async (sessionId) => {
    const response = await axios.delete(`${api_url}/sessions/${sessionId}`);
    return response.data;
};

export const getChatHistory = async (sessionId = null, limit = 10) => {
    const params = { limit };
    if (sessionId) {
        params.session_id = sessionId;
    }
    const response = await axios.get(`${api_url}/history`, { params });
    return response.data;
};