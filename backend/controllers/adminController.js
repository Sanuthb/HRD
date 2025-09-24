import Candidate from "../models/Candidate.js";

export const listCandidates = async (req, res) => {
  const candidates = await Candidate.find();
  res.json(candidates);
};

export const evaluateCandidate = async (req, res) => {
  const { id } = req.params;
  const { scores } = req.body;

  const candidate = await Candidate.findByIdAndUpdate(
    id,
    { scores },
    { new: true }
  );

  res.json({ message: "Scores updated", candidate });
};
