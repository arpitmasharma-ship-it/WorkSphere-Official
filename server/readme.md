## npm install express mongoose cors dotenv
## These are the packages we'll use:
Package	Purpose
express	=>     Creates our backend server and API routes.
mongoose	=>     Helps Node.js communicate with MongoDB.
cors	=>     Allows our React frontend to communicate with our backend.
dotenv	=>     Keeps configuration values such as database URLs in environment variables.


## Your frontend and backend run on different origins:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
Browsers apply cross-origin security restrictions. CORS middleware allows our backend to permit requests from another origin, such as our React frontend.




## Middleware request aur controller ke beech mein kaam karta hai. It can inspect a request, validate it, authenticate a user, or handle other processing before the controller runs.


<!-- 
Client / Frontend / React 
↓  => HTTP Request
Server.js
↓
Route
↓
Middleware
Request check / processing
↓
Controller
↓
MongoDB

 -->