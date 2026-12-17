import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    workspace: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
    },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    action: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Activity = mongoose.model("Activity", activitySchema);

export default Activity;


/* 
- workspace: Kis workspace mein activity hui.
- project: Kis project se related activity hai.
- user: Kis user ne action perform kiya.
- action: Action ka type, jaise TASK_CREATED.
- description: Human-readable detail.
- timestamps: Activity kab hui (createdAt). */
