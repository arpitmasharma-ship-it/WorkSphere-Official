import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});


/* 
1. getCurrentUser() → Backend se logged-in user ki details laata hai.
2. Interceptor → Har API request ke saath automatically token bhejta hai.
3. ProtectedRoute → Frontend par unauthorized users ko protected pages access karne se rokta hai. */




/* 
Login ke baad tumhe different APIs call karni hain:
- Get Projects
- Create Project
- Get Tasks
- Update Task
- Delete Task
Backend ko kaise pata chalega ki request Arpit ne bheji hai?

Answer: JWT token ke through.

Har protected API request ke saath token bhejna padega. */


// ye jb login page ma local storage ma token and user save krta hai tb kaam aata hai tb hi bana lena.
// Request Interceptor
api.interceptors.request.use(
    /* config ek object hota hai jisme API request ki information hoti hai. */
    /* {
  method: "get",
  url: "/api/projects",
  headers: {}
} */
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
        // Jab frontend se API request jaati hai, interceptor automatically token attach kar deta hai.
    },
    (error) => {
        return Promise.reject(error);
    }
);
/* 
Frontend → GET /api/projects
                 ↓
          Axios Interceptor  // backend pe jana se phele intercepter chala . 
                 ↓
          Token attached
                 ↓
             Backend
                 ↓
          authMiddleware
                 ↓
          Projects response 
          */



/* 
api.interceptors.request.use()


- api = tumhara Axios instance.
- interceptors = request/response ke beech mein kaam karne wale handlers.
- request = backend ko request bhejne se pehle.
- use() = interceptor register karna.
Matlab: Jab bhi is api instance se request jayegi, pehle interceptor execute hoga. */



export default api;