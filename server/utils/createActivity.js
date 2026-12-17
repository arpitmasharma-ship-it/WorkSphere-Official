import Activity from "../models/Activity.js";

const createActivity = async ({
  workspace,
  project = null,
  user,
  action,
  description,
}) => {
  try {
    await Activity.create({
      workspace,
      project,
      user,
      action,
      description,
    });
  } catch (error) {
    console.log("Activity creation failed:", error.message);
  }
};

export default createActivity;