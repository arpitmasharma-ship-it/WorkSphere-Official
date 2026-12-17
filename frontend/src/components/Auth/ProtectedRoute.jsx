/* Frontend pages protect karta hai */
/* 
1. getCurrentUser() → Backend se logged-in user ki details laata hai.
2. Interceptor → Har API request ke saath automatically token bhejta hai.
3. ProtectedRoute → Frontend par unauthorized users ko protected pages access karne se rokta hai.

*/
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
    const token = localStorage.getItem("token");

    // Token nahi hai toh login page par bhejo
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Token hai toh protected page access karne do
    return <Outlet />;
};

export default ProtectedRoute;

/* 

ProtectedRoute ka kaam

User opens =>  /projects
          ↓
    ProtectedRoute
          ↓
    Token available?
       /       \
     Yes        No
      ↓          ↓
  Projects     Login
  
  */

