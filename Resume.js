import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  education: String,
  experience: String,
  skills: String,
  projects: String,
});

export default mongoose.model("Resume", resumeSchema);
