// tracker/requests.js
import API from "../../api/axios.js";

// Bugungi trackni olish
export const getTodayTrack = async () => {
    const response = await API.get('/challenges/today/track');
    return response.data;
};

// Bugungi trackni yaratish
export const createTodayTrack = async () => {
    const response = await API.post('/challenges/today/track');
    return response.data;
};

// Taskni index bo'yicha toggle qilish
export const toggleTask = async (taskIndex) => {
    const response = await API.patch(`/challenges/today/toggle-task/${taskIndex}`);
    return response.data;
};

// Taskni ID bo'yicha toggle qilish
export const toggleTaskById = async (taskId) => {
    const response = await API.patch(`/challenges/today/toggle-task-by-id/${taskId}`);
    return response.data;
};

// Kunni yakunlash
export const endDay = async (data = {}) => {
    const response = await API.post('/challenges/today/end-day', data);
    return response.data;
};

// Progress statistikasini olish
export const getProgressStats = async () => {
    const response = await API.get('/challenges/stats/progress');
    return response.data;
};

// Challenge lar bilan ishlash (sizning kodingiz)
export const getChallenges = async () => {
    const response = await API.get('/challenges');
    return response.data;
};

export const createChallengeAPI = async (challenge) => {
    const response = await API.post('/challenges', challenge);
    return response.data;
};

export const updateChallengeAPI = async (id, challenge) => {
    const response = await API.patch(`/challenges/${id}`, challenge);
    return response.data;
};

export const deleteChallengeAPI = async (id) => {
    const response = await API.delete(`/challenges/${id}`);
    return response.data;
};

export const startChallengeAPI = async (id) => {
    const response = await API.patch(`/challenges/${id}/start`);
    return response.data;
};

export const stopChallengeAPI = async (id) => {
    const response = await API.patch(`/challenges/${id}/stop`);
    return response.data;
};

export const completeChallengeAPI = async (id) => {
    const response = await API.patch(`/challenges/${id}/complete`);
    return response.data;
};

export const restartChallengeAPI = async (id) => {
    const response = await API.post(`/challenges/${id}/restart`);
    return response.data;
};

// Yangi: Challenge ni ID bo'yicha olish
export const getChallengeById = async (id) => {
    const response = await API.get(`/challenges/${id}`);
    return response.data;
};

export const checkChallengeCompletion = async (challengeId) => {
    const response = await API.get(`/challenges/${challengeId}/completion`);
    return response.data;
};