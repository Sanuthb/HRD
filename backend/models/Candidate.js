import mongoose from "mongoose";

const CandidateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  videoPath: { type: String },
  reflection: { type: String },
  scores: {
    domainKnowledge: { type: Number, default: 0 },
    communication: { type: Number, default: 0 },
    problemSolving: { type: Number, default: 0 },
    collaboration: { type: Number, default: 0 },
    selfAwareness: { type: Number, default: 0 }
  }
}, { timestamps: true });

export default mongoose.model("Candidate", CandidateSchema);
