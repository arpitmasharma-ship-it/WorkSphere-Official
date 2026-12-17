import Project from "../models/Project.js";
import Task from "../models/Task.js";
import Workspace from "../models/Workspace.js";
import createActivity from "../utils/createActivity.js";

// GET ALL PROJECTS
export const getProjects = async (req, res) => {
  try {
    // const projects = await Project.find(); 
    // Ye database ke saare users ke projects return karega.
    //  Humein ise current logged-in user ke projects tak limit karna hai.


    const { workspaceId } = req.query;

    if (!workspaceId) {
      return res.status(400).json({
        message: "Workspace ID is required",
      });
    }


    // ye current login user ke project show kraga only dusre users ke project show nhi krega . 

    // const projects = await Project.find({
    //   owner: req.user.id,
    // });  // ye selected user ke sare project return krta hai .
    // 
    /* 
    Ye kaise kaam karega?
- authMiddleware JWT verify karta hai.
- req.user.id mein logged-in user ki ID available hoti hai.
- Project.find({ owner: req.user.id }) sirf usi user ke projects fetch karta hai.
 */
    const projects = await Project.find({
      owner: req.user.id,
      workspace: workspaceId,
    });  // Ye sirf us user ke selected workspace ke projects return karega. 

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE PROJECT
export const createProject = async (req, res) => {
  try {
    const { name, description, status, progress, workspace } = req.body;


    if (!name || !workspace) {
      return res.status(400).json({
        message: "Project name and workspace are required",
      });
    }
    // Check whether workspace belongs to logged-in user
    const existingWorkspace = await Workspace.findOne({
      _id: workspace,
      owner: req.user.id, //ye workspace login user ki hai ki nhi . 
    });

    if (!existingWorkspace) {
      return res.status(404).json({
        message: "Workspace not found",
      });
    }


    const project = await Project.create({
      name,
      description,
      status,
      progress,
      workspace,
      owner: req.user.id, // this is important ki current login user ki id project ke owner me store ho jayegi . 
    });
    /* 
    owner: req.user.id kyun?
Maan lo:
- User A login karta hai.
- User A project create karta hai.
- Middleware JWT se User A ki ID req.user.id mein attach karta hai.
- Project create hote waqt wahi ID owner field mein save ho jaati hai.
 */

  // Creating the Activity  Here for creating Activity 

await createActivity({
  workspace: workspace,
  project: project._id,
  user: req.user.id,
  action: "PROJECT_CREATED",
  description: `Created project "${project.name}"`,
});

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// DELETE PROJECT
export const deleteProject = async (req, res) => {
  try {
    // const project = await Project.findByIdAndDelete(req.params.id);
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }
    // project ke sath us project ki id se bana hua task bhi tho delete ho na 
    await Task.deleteMany({ project: req.params.id });


    

 // Creating Activity for deleting project 
    await createActivity({
  workspace: project.workspace,
  project: project._id,
  user: req.user.id,
  action: "PROJECT_DELETED",
  description: `Deleted project "${project.name}"`,
});





    res.status(200).json({
      message: "Project and associated tasks deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE PROJECT
export const updateProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    const project = await Project.findByIdAndUpdate(
      {
        _id: req.params.id,
        owner: req.user.id, // this is importarnt . 
        /* 
        Ab MongoDB dono conditions check karega:
1. Project ki ID match honi chahiye.
2. Project ka owner logged-in user hona chahiye. */
      },
      {
        name,
        description,
      },
      {
        new: true,
        runValidators: true,
      }
      /* 
      new: true → updated project return karega.
      runValidators: true → schema validations check karega.
      */
    );

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }


 // Creatig Activity for Updating the Project 
    await createActivity({
  workspace: project.workspace,
  project: project._id,
  user: req.user.id,
  action: "PROJECT_UPDATED",
  description: `Updated project "${project.name}"`,
});

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};