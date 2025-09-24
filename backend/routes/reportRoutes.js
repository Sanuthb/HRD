import express from "express";
const router = express.Router();

// Fake scoring
router.post("/", (req, res) => {
  const scores = {
    "Domain Knowledge": 4,
    "Communication": 5,
    "Problem Solving": 4,
    "Collaboration": 3,
    "Self Awareness": 5,
  };
  res.json({ scores, generatedAt: new Date().toISOString() });
});

export default router;
