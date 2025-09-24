import express from "express";
import { listCandidates, evaluateCandidate } from "../controllers/adminController.js";

const router = express.Router();

router.get("/candidates", listCandidates);
router.post("/candidates/:id/evaluate", evaluateCandidate);

export default router;
