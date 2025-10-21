// requests.js
import API from "../../api/axios.js";

export const getProgressOverview = async () => {
    try {
        const response = await API.get('/challenges/progress/overview');
        return response.data;
    } catch (error) {
        console.error('Error fetching progress overview:', error);
        throw new Error(error.response?.data?.message || 'Failed to fetch progress overview');
    }
};

// Daily Tracker uchun requestlar
export const getTodayTrack = async () => {
    try {
        const response = await API.get('/challenges/today/track');
        return response.data;
    } catch (error) {
        console.error('Error fetching today track:', error);
        throw new Error(error.response?.data?.message || 'Failed to fetch today\'s tracks');
    }
};

export const toggleTaskById = async (taskId) => {
    try {
        const response = await API.patch(`/challenges/today/toggle-task-by-id/${taskId}`);
        return response.data;
    } catch (error) {
        console.error('Error toggling task:', error);
        throw new Error(error.response?.data?.message || 'Failed to toggle task');
    }
};

export const endDay = async (data) => {
    try {
        const response = await API.post('/challenges/today/end-day', data);
        return response.data;
    } catch (error) {
        console.error('Error ending day:', error);
        throw new Error(error.response?.data?.message || 'Failed to end day');
    }
};

// Boshqa challenge related requests
export const getAllChallenges = async () => {
    try {
        const response = await API.get('/challenges');
        return response.data;
    } catch (error) {
        console.error('Error fetching challenges:', error);
        throw new Error(error.response?.data?.message || 'Failed to fetch challenges');
    }
};

export const createChallenge = async (challengeData) => {
    try {
        const response = await API.post('/challenges', challengeData);
        return response.data;
    } catch (error) {
        console.error('Error creating challenge:', error);
        throw new Error(error.response?.data?.message || 'Failed to create challenge');
    }
};

export const startChallenge = async (challengeId) => {
    try {
        const response = await API.patch(`/challenges/${challengeId}/start`);
        return response.data;
    } catch (error) {
        console.error('Error starting challenge:', error);
        throw new Error(error.response?.data?.message || 'Failed to start challenge');
    }
};