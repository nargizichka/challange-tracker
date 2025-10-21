import API from "../../api/axios.js";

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