import api from "./axios.js";

export const registerUser = (userData) => {
    return api.post("/auth/register", userData);
};

export const loginUser = (userData) => {
    return api.post("/auth/login", userData);
};

export const getCurrentUser = (token) => {
    return api.get("/auth/me", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};

/* 
1. getCurrentUser() → Backend se logged-in user ki details laata hai.
2. Interceptor → Har API request ke saath automatically token bhejta hai.
3. ProtectedRoute → Frontend par unauthorized users ko protected pages access karne se rokta hai. */


 /* MOST IMPORTANT  */

/* 



1. Interceptor kya karta hai?
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});


Ye automatically har API request ke saath token attach karta hai.
2. getCurrentUser() kya kar raha hai?
export const getCurrentUser = (token) => {
    return api.get("/auth/me", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};


Ye manually Authorization header mein token attach kar raha hai.*/



