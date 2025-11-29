import { Router } from "express";
import { auth } from "../middleware/auth";
import { allow } from "../middleware/roles";
import {
  listDeals,
  listMyDeals,
  createDeal,
} from "../controllers/deals.controller";

const router = Router();

// Admin / super_admin can see all deals
router.get("/", auth, allow("super_admin", "admin"), listDeals);

// Agent / sub_agent can see only their deals
router.get("/my", auth, allow("super_admin", "admin", "agent", "sub_agent"), listMyDeals);

// Any logged-in agent can create a deal for their lead
router.post(
  "/",
  auth,
  allow("super_admin", "admin", "agent", "sub_agent"),
  createDeal
);

export default router;
