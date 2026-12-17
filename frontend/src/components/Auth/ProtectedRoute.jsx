/* Frontend pages protect karta hai */
/* 
1. getCurrentUser() → Backend se logged-in user ki details laata hai.
2. Interceptor → Har API request ke saath automatically token bhejta hai.
3. ProtectedRoute → Frontend par unauthorized users ko protected pages access karne se rokta hai.

*/
import { Navigate, Outlet } from "react-router-dom";


const ProtectedRoute = () => {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    /* 
    Abhi ek issue hai: agar User already logged in hai aur /login open karta hai, toh Login page phir bhi show hota hai.

Hum ise fix karenge:
- Token present → Dashboard (/) par redirect.
- Token absent → Login page show.
     */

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

