import API from "../../api/axios.js";

export const toggleTaskById = async (taskId) => {
    try {
        const response = await API.patch(`/challenges/today/toggle-task-by-id/${taskId}`);
        return response.data;
    } catch (error) {
        console.error('Error toggling task:', error);

        // Backenddan kelgan error messageni olamiz
        const errorMessage = error.response?.data?.message || error.message || 'Failed to toggle task';
        throw new Error(errorMessage);
    }
};

export const getDashboardData = async () => {
    try {
        const response = await API.get('/challenges/dashboard/data');
        return response.data;
    } catch (error) {
        console.error('Error fetching dashboard data:', error);
        throw new Error(error.response?.data?.message || 'Failed to fetch dashboard data');
    }
};

export const startDay = async () => {
    try {
        const response = await API.post('/challenges/today/start-day');
        return response.data;
    } catch (error) {
        console.error('Error starting day:', error);
        throw new Error(error.response?.data?.message || 'Failed to start day');
    }
};
