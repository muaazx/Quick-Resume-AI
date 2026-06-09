import mongoose from "mongoose";
import { themeColors } from "@/frontend/utils";

const resumeSchema = new mongoose.Schema({
  resumeId: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  title: { type: String, required: true },
  updatedAt: { type: Date, default: Date.now },
  firstName: { type: String },
  lastName: { type: String },
  jobTitle: { type: String },
  address: { type: String },
  phone: { type: String },
  email: { type: String },
  summary: { type: String },
  experience: [{ type: mongoose.Schema.Types.ObjectId, ref: "Experience" }],
  education: [{ type: mongoose.Schema.Types.ObjectId, ref: "Education" }],
  skills: [{ type: mongoose.Schema.Types.ObjectId, ref: "Skill" }],
  projects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Project" }],
  languages: [{ type: mongoose.Schema.Types.ObjectId, ref: "Language" }],
  hobbies: { type: String },
  themeColor: { type: String, default: themeColors[0] },
}, { strictPopulate: false, optimisticConcurrency: true } as mongoose.SchemaOptions);

// Compound Index for optimized querying and sorting by user
resumeSchema.index({ userId: 1, updatedAt: -1 });

// Text Index for search functionality
resumeSchema.index({ title: "text", jobTitle: "text" });


if (mongoose.models.Resume) {
  delete mongoose.models.Resume;
}

const Resume = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);

export default Resume;
