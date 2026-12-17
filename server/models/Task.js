import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },

    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
        required: true,
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High"], // enum ka mtlb hota hai ki esma bs ye tin hi ho sakthi hai .
        default: "Medium", // this is also imp . 
    },

    dueDate: {
        type: String,
        default: "No deadline",
    },

    completed: {
        type: Boolean,
        default: false,
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null, // → task abhi kisi ko assign nahi hua.
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,  //  ObjectId => dusra document ki id ko store krta hai . 
        ref: "User", // Ye batata hai ki ye ID kis model ko refer karti hai — User model ko.
        required: true, // 
    },

    status: {
        type: String,
        enum: ["To Do", "In Progress", "Done"],
        default: "To Do",
    },
    
});



const Task = mongoose.model("Task", taskSchema);
export default Task; 