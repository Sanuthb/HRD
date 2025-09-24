import Candidate from "../models/Candidate.js";

export const uploadVideo = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const { name } = req.body;

    const candidate = new Candidate({
      name,
      videoPath: `/uploads/${req.file.filename}`
    });

    await candidate.save();

    res.json({ message: "Video uploaded successfully", candidate });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const addReflection = async (req, res) => {
  try {
    const { id } = req.params;
    const { reflection } = req.body;

    const candidate = await Candidate.findByIdAndUpdate(
      id,
      { reflection },
      { new: true }
    );

    res.json({ message: "Reflection saved", candidate });
  } catch (err) {
    res.status(500).json({ message: "Error saving reflection" });
  }
};
