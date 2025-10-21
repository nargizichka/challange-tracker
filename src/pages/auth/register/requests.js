import api from "../../../api/axios";

export const registerUser = async (data) => {
    try {
        const response = await api.post("/auth/register", data);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: "Server bilan bog‘lanib bo‘lmadi." };
    }
};
