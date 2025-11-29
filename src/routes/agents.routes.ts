import { Router } from "express";
import { auth } from "../middleware/auth";
import { allow } from "../middleware/roles";
import { listAgents, createAgent } from "../controllers/agents.controller";

const router = Router();

// only admin / super_admin can view full agent list and create agents for now
router.get("/", auth, allow("super_admin", "admin"), listAgents);
router.post("/", auth, allow("super_admin", "admin"), createAgent);

export default router;
