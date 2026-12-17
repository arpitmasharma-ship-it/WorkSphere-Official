import Comment from "../models/Comment.js";
import Task from "../models/Task.js";
import Workspace from "../models/Workspace.js";

// Check whether logged-in user has access to the task
const checkTaskAccess = async (taskId, userId) => {
  const task = await Task.findById(taskId).populate({
    path: "project",
    select: "workspace",
  });

  if (!task || !task.project) {
    return null;
  }

  const workspace = await Workspace.findOne({
    _id: task.project.workspace,
    $or: [
      { owner: userId },
      { "members.user": userId },
    ],
  });

  return workspace ? task : null;
};

// Add comment
export const createComment = async (req, res) => {
  try {
    const { text } = req.body;
    const { taskId } = req.params;

    if (!text || !text.trim()) {
      return res.status(400).json({
        message: "Comment cannot be empty",
      });
    }

    const task = await checkTaskAccess(taskId, req.user.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found or access denied",
      });
    }

    const comment = await Comment.create({
      task: taskId,
      user: req.user.id,
      text: text.trim(),
    });

    const populatedComment = await Comment.findById(comment._id)
      .populate("user", "name email");

    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get comments of a task
export const getComments = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await checkTaskAccess(taskId, req.user.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found or access denied",
      });
    }

    const comments = await Comment.find({
      task: taskId,
    })
      .populate("user", "name email")
      .sort({ createdAt: 1 });

    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};