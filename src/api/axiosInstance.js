import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // ✅ http://localhost:5000/api/v1
  withCredentials: true, // 🔥 cookies ke liye MUST
});

// 🔥 AUTO REFRESH TOKEN HANDLER
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // ❌ agar login/register/me fail hua → refresh try mat karo
    const skipUrls = ["/auth/login", "/auth/register", "/auth/me"];

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/auth/refresh") &&
      !skipUrls.some((url) => originalRequest.url.includes(url))
    ) {
      originalRequest._retry = true;

      try {
        await API.post("/auth/refresh");
        return API(originalRequest);
      } catch (refreshError) {
        console.log("Refresh Failed:", refreshError);
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export default API;
