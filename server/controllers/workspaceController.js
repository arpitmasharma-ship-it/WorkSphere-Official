
import Workspace from "../models/Workspace.js";
import User from "../models/User.js";

// Create Workspace
export const createWorkspace = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Workspace name is required",
            });
        }

        const workspace = await Workspace.create({
            name,
            description,
            owner: req.user.id,
        });
        /* Yahan hum frontend se owner ID nahi le rahe. 
        authMiddleware JWT verify karke req.user attach karta hai.
         Isliye workspace ka owner authenticated user hi hoga. */

        res.status(201).json({
            message: "Workspace created successfully",
            workspace,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Get User Workspaces
export const getWorkspaces = async (req, res) => {
    try {
        // const workspaces = await Workspace.find({
        //     owner: req.user.id,
        // });
        const workspaces = await Workspace.find({
            //   or => Dono conditions mein se koi EK bhi true honi chahiye.
            $or: [
                // Yahan owner ki ID aur logged-in user ki ID same hai.
                { owner: req.user.id },
                // Condition 2: User workspace ka member hai
                { "members.user": req.user.id },
            ],
        }).populate("members.user", "name email");
        // populate ka benefit => Iska benefit: Ab workspace response mein member ki sirf ID nahi,
        //  balki name aur email bhi milenge.
        /* 
        Condition	Kya check kar rahi hai?
owner: req.user.id	Kya logged-in user workspace ka creator/owner hai?
members.user: req.user.id	Kya logged-in user workspace ke members mein present hai?
Same ID isliye use ho rahi hai kyunki hum ek hi logged-in user ko dono jagah search kar rahe hain. */

        /* 
        .populate("members.user", "name email")
        
        Iska matlab hai:
        1. members array ke andar jao.
        2. Har member ke andar jo user field hai, uski ID uthao.
        3. User collection mein us ID ka document find karo.
        4. Us document se name aur email fields populate kar do.
         */


        res.status(200).json(workspaces);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};


// Add Member to Workspace
export const addWorkspaceMember = async (req, res) => {
    try {
        const { email, role } = req.body;
        const { workspaceId } = req.params;

        if (!email) {
            return res.status(400).json({
                message: "Member email is required",
            });
        }

        // Check workspace ownership
        // const workspace = await Workspace.findOne({
        //     _id: workspaceId,
        //     owner: req.user.id,
        // });

        const workspace = await Workspace.findOne({
            _id: workspaceId,
            $or: [
                { owner: req.user.id },
                {
                    members: {
                        $elemMatch: {
                            user: req.user.id,
                            role: "Admin",
                        },
                    },
                },
            ],
        });

        /* 
        Ab:
- Owner → member add kar sakta hai.
- Admin → member add kar sakta hai.
- Member → permission denied. */


        if (!workspace) {
            return res.status(403).json({
                message: "You are not authorized to add members",
            });
        }


       
        // Find user by email
        const user = await User.findOne({
            email: email.toLowerCase().trim(),
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        // Owner cannot be added as a member
        if (user._id.toString() === req.user.id) {
            return res.status(400).json({
                message: "Workspace owner cannot be added as a member",
            });
        }

        // Check duplicate member
        const alreadyMember = workspace.members.some(
            (member) => member.user.toString() === user._id.toString()
        );

        if (alreadyMember) {
            return res.status(400).json({
                message: "User is already a workspace member",
            });
        }

        workspace.members.push({
            user: user._id,
            role: role === "Admin" ? "Admin" : "Member",
        });

        await workspace.save();

        res.status(200).json({
            message: "Member added successfully",
            workspace,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};



/* 

1. Change member role.
2. Remove member.
Role security: Sirf Workspace Owner role change ya member remove kar sakta hai.*/





// Update Workspace Member Role
export const updateMemberRole = async (req, res) => {
    try {
        const { workspaceId, memberId } = req.params;
        const { role } = req.body;

        if (!["Admin", "Member"].includes(role)) {
            return res.status(400).json({
                message: "Invalid role",
            });
        }

        const workspace = await Workspace.findOne({
            _id: workspaceId,
            owner: req.user.id,
        });

        if (!workspace) {
            return res.status(403).json({
                message: "Only workspace owner can change roles",
            });
        }

        const member = workspace.members.find(
            (item) => item.user.toString() === memberId
        );

        if (!member) {
            return res.status(404).json({
                message: "Member not found",
            });
        }

        member.role = role;

        await workspace.save();

        res.status(200).json({
            message: "Member role updated successfully",
            workspace,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Remove Workspace Member
export const removeWorkspaceMember = async (req, res) => {
    try {
        const { workspaceId, memberId } = req.params;

        const workspace = await Workspace.findOne({
            _id: workspaceId,
            owner: req.user.id,
        });

        if (!workspace) {
            return res.status(403).json({
                message: "Only workspace owner can remove members",
            });
        }

        const memberExists = workspace.members.some(
            (member) => member.user.toString() === memberId
        );

        if (!memberExists) {
            return res.status(404).json({
                message: "Member not found",
            });
        }

        workspace.members = workspace.members.filter(
            (member) => member.user.toString() !== memberId
        );

        await workspace.save();

        res.status(200).json({
            message: "Member removed successfully",
            workspace,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



