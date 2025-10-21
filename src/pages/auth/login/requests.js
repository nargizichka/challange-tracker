import API from "../../../api/axios";

/**
 * Login so'rovi
 * @param {string} email
 * @param {string} password
 * @returns {Promise<object>} { access_token, user }
 */
export async function loginRequest(email, password) {
    try {
        const response = await API.post("/auth/login", { email, password });
        const data = response.data;

        // Tokenni saqlaymiz
        localStorage.setItem("access_token", data.access_token);
        localStorage.setItem("user", JSON.stringify(data.user));

        return data;
    } catch (error) {
        console.error("Login error:", error);
        // API xatosini qaytaramiz
        if (error.response && error.response.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error("Tizimda xatolik yuz berdi");
    }
}
