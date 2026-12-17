import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

import express from "express";
import taskRoutes from "./routes/taskRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";

import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import workspaceRoutes from "./routes/workspaceRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";

dotenv.config();
connectDB();


const app = express();
app.use(express.json()); // When our React frontend sends data to the backend, it often sends JSON.
app.use(express.json());


// app.use(cors());
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://work-sphere-official-tau.vercel.app",
        "https://work-sphere-official-xtx28t9v3-arpitmasharma-ship-its-projects.vercel.app"
    ],
    credentials: true
}));



app.use("/api/tasks", taskRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/workspaces", workspaceRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/activities", activityRoutes);

app.use(errorMiddleware); // this is used to hadle the error here 


app.get("/", (req, res) => {
    res.send("WorkSphere backend is running!");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});



// for understanding Here .
// http://localhost:5000/api/task/