import API from "../../api/axios.js";

export const profileRequests = {
    // Profil ma'lumotlarini olish
    getProfile: async () => {
        try {
            const response = await API.get('/auth/profile');
            return response.data;
        } catch (error) {
            console.error('Profile fetch error:', error);
            throw error;
        }
    },

    // Profilni yangilash
    updateProfile: async (profileData) => {
        try {
            const response = await API.put('/auth/profile', profileData);
            return response.data;
        } catch (error) {
            console.error('Profile update error:', error);
            throw error;
        }
    },

    // Parolni o'zgartirish
    changePassword: async (passwordData) => {
        try {
            const response = await API.put('/auth/change-password', passwordData);
            return response.data;
        } catch (error) {
            console.error('Password change error:', error);
            throw error;
        }
    },

    // User statistikasini olish
    getStats: async () => {
        try {
            const response = await API.get('/auth/stats');
            return response.data;
        } catch (error) {
            console.error('Stats fetch error:', error);
            throw error;
        }
    },

    // Logout
    logout: async () => {
        try {
            // Backendga logout so'rovini yuborish (ixtiyoriy)
            // await API.post('/auth/logout');

            // Asosiy ish - frontenddagi tokenlarni tozalash
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            localStorage.removeItem('access_token');
            sessionStorage.removeItem('token');
            sessionStorage.removeItem('user');


            // Cookie larni ham tozalash kerak bo'lsa
            document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';

            return { success: true, message: 'Successfully logged out' };
        } catch (error) {
            console.error('Logout error:', error);
            // Backendda xatolik bo'lsa ham frontend tozalashni davom ettiramiz
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            throw error;
        }
    }
};

export default profileRequests;