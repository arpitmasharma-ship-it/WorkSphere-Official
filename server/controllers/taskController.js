import Task from "../models/Task.js";
import Project from "../models/Project.js";
import Workspace from "../models/Workspace.js";
import createActivity from "../utils/createActivity.js";

// Get all tasks
export const getTasks = async (req, res) => {
  try {
    // const tasks = await Task.find(); //  this will find the all the task . 
    // Ye database ke saare tasks fetch karta hai. 

    // Ye logged-in user ke saare tasks fetch karta hai, chahe woh kisi bhi workspace ke project mein hon.
    // const tasks = await Task.find({
    //   owner: req.user.id,
    // });

    const { workspaceId } = req.query;

    if (!workspaceId) {
      return res.status(400).json({
        message: "Workspace ID is required",
      });
    }

    // Find projects belonging to this user and workspace
    const projects = await Project.find({
      owner: req.user.id,
      workspace: workspaceId,
    });

    // Extract all project IDs
    const projectIds = projects.map((project) => project._id);

    // Fetch tasks belonging to those projects
    const tasks = await Task.find({
      owner: req.user.id,
      project: { $in: projectIds },
      /* $in ka matlab hai: database mein
       aise tasks find karo jinka project field projectIds array mein present 
       kisi bhi ID se match karta ho. */
    });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a task


export const createTask = async (req, res) => {

  try {
    // console.log("Received body:", req.body);
    const { title, project, priority, dueDate, completed, assignedTo, status } = req.body;

    if (!title || !project) {
      return res.status(400).json({
        message: "Title and project are required",
      });
    }


    // ye additional add kr raha hai for user based task and project  showing 

    // Check whether project belongs to logged-in user
    const existingProject = await Project.findOne({
      _id: project, // id match krnhi chaiye 
      owner: req.user.id,  // user login in hona chaiye . 
    });
    /* 
    Maan lo User A login hai aur User B ke project ki ID bhejta hai.
- Project ID match ho sakti hai.
- Lekin owner ID match nahi hogi.
- existingProject null milega.
- Task create nahi hoga. */

    if (!existingProject) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    // Check whether assigned user belongs to this workspace
    if (assignedTo) {
      const workspace = await Workspace.findOne({
        _id: existingProject.workspace,
        /* 
        existingProject = {
  title: "WorkSphere",
  workspace: "workspace123"
} => Toh MongoDB workspace123 wale workspace ko search karega. */

        $or: [
          { owner: assignedTo },
          { "members.user": assignedTo },
        ],
        /* 
        - { owner: assignedTo }
  Check karo ki assigned user workspace ka owner hai ya nahi.
- { "members.user": assignedTo }
  Check karo ki assigned user workspace ke members array mein present hai ya nahi. */

      });

      if (!workspace) {
        return res.status(400).json({
          message: "Assigned user is not a workspace member",
        });
      }
    }

    const task = await Task.create({  // yeha ye Task ko create kr dega .
      title,
      project,
      priority,
      dueDate,
      completed,
      owner: req.user.id,
      assignedTo: assignedTo || null,
      status: status || "To Do",

    });


    // Activity for creating the Task 

    await createActivity({
      workspace: existingProject.workspace,
      project: existingProject._id,
      user: req.user.id,
      action: "TASK_CREATED",
      description: `Created task "${task.title}"`,
    });



    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a task
export const updateTask = async (req, res) => {
  try {
    const { title, project, priority, dueDate, completed, assignedTo, status } = req.body;

    // Find current task
    const currentTask = await Task.findOne({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!currentTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    // Check whether the new project belongs to logged-in user
    const projectId = project || currentTask.project;

    const existingProject = await Project.findOne({
      _id: projectId,
      owner: req.user.id,
    });

    if (!existingProject) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    // Validate assigned user
    if (assignedTo) {
      const workspace = await Workspace.findOne({
        _id: existingProject.workspace,
        $or: [
          { owner: assignedTo },
          { "members.user": assignedTo },
        ],
      });

      if (!workspace) {
        return res.status(400).json({
          message: "Assigned user is not a workspace member",
        });
      }
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user.id,
      },
      {
        title,
        project,
        priority,
        dueDate,
        completed,
        assignedTo,
        status,
      },
      { new: true, runValidators: true }
    );


    // Creating Activity for updating the Task 
    await createActivity({
  workspace: existingProject.workspace,
  project: existingProject._id,
  user: req.user.id,
  action: "TASK_UPDATED",
  description: `Updated task "${task.title}"`,
});

    res.status(200).json(task);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a task
export const deleteTask = async (req, res) => {
  try {
    // const task = await Task.findByIdAndDelete(req.params.id);
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

// Activity for deleting the TAsk 
    const project = await Project.findById(task.project);

if (project) {
  await createActivity({
    workspace: project.workspace,
    project: project._id,
    user: req.user.id,
    action: "TASK_DELETED",
    description: `Deleted task "${task.title}"`,
  });
}

    res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET TASKS BY PROJECT ID
// export const getTasksByProject = async (req, res) => {
//   try {
//     const tasks = await Task.find({
//       project: req.params.projectId,
//     });

//     res.status(200).json(tasks);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// };


// GET TASKS BY PROJECT ID
export const getTasksByProject = async (req, res) => {
  try {
    // Verify project ownership
    const project = await Project.findOne({
      _id: req.params.projectId,
      owner: req.user.id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    // Fetch tasks of this project and user
    const tasks = await Task.find({
      project: req.params.projectId,
      owner: req.user.id,
    });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};