import mongoose from "mongoose";

const WorkflowSchema = new mongoose.Schema({
  name: String,
  status: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Workflow ||
  mongoose.model("Workflow", WorkflowSchema);