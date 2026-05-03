import API from "../api/axiosInstance";

// 🔐 LOGIN
export const loginService = async (data) => {
  try {
    const res = await API.post("/auth/login", data);
    return res.data.data;
  } catch (error) {
    console.log("Login Error:", error.response?.data || error);
    throw error;
  }
};

// 📝 REGISTER
export const registerService = async (data) => {
  try {
    const res = await API.post("/auth/register", data);
    return res.data.data;
  } catch (error) {
    console.log("Register Error:", error.response?.data || error);
    throw error;
  }
};

// 👤 GET PROFILE
export const getProfileService = async () => {
  try {
    const res = await API.get("/auth/me");
    return res.data.data;
  } catch (error) {
    console.log("Profile Error:", error.response?.data || error);
    throw error;
  }
};

// 🚪 LOGOUT
export const logoutService = async () => {
  try {
    await API.post("/auth/logout");
  } catch (error) {
    console.log("Logout Error:", error.response?.data || error);
    throw error;
  }
};
