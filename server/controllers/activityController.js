import Activity from "../models/Activity.js";
import Workspace from "../models/Workspace.js";

// GET ACTIVITY HISTORY
export const getActivities = async (req, res) => {
  try {
    const { workspaceId } = req.params;

    // Check whether logged-in user belongs to this workspace
    const workspace = await Workspace.findOne({
      _id: workspaceId,
      $or: [
        { owner: req.user.id },
        { "members.user": req.user.id },
      ],
    });

    if (!workspace) {
      return res.status(404).json({
        message: "Workspace not found",
      });
    }

    // Fetch workspace activities
    const activities = await Activity.find({
      workspace: workspaceId,
    })
      .populate("user", "name email")
      .populate("project", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(activities);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


/* 

- orkspaceId: jis workspace ki history chahiye.
- Workspace.findOne(): verify karega ki logged-in user workspace ka owner ya member hai.
- Activity.find(): us workspace ki activities fetch karega.
- populate(): user aur project ki details bhi dega.
- sort({ createdAt: -1 }): latest activity sabse pehle dikhayega.*/


