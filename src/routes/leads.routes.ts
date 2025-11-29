import { Router } from "express";
import { auth } from "../middleware/auth";
import { allow } from "../middleware/roles";
import {
  listLeads,
  createLead,
  updateLeadStatus,
} from "../controllers/leads.controller";

const router = Router();

// agents & admins can see and create leads
router.get("/", auth, allow("super_admin", "admin", "agent", "sub_agent"), listLeads);
router.post("/", auth, allow("super_admin", "admin", "agent", "sub_agent"), createLead);

// only admin / super_admin can change status
router.patch("/:id/status", auth, allow("super_admin", "admin"), updateLeadStatus);

export default router;
