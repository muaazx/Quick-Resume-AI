import mongoose from "mongoose";

const languageSchema = new mongoose.Schema({
  name: { type: String },
  proficiency: { type: String }, // e.g., Beginner, Intermediate, Advanced, Native
}, { optimisticConcurrency: true });

const Language = mongoose.models.Language || mongoose.model("Language", languageSchema);

export default Language;
