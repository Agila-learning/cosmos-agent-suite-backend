import { Router } from "express";
import { auth } from "../middleware/auth";
import { allow } from "../middleware/roles";
import {
  listCommissions,
  myCommissionSummary,
  markCommissionPaid,
} from "../controllers/commissions.controller";

const router = Router();

// Admin / super_admin: view all commissions
router.get("/", auth, allow("super_admin", "admin"), listCommissions);

// Any agent: view their own commission summary
router.get(
  "/my-summary",
  auth,
  allow("super_admin", "admin", "agent", "sub_agent"),
  myCommissionSummary
);

// Admin / super_admin: mark a commission as paid
router.patch(
  "/:id/pay",
  auth,
  allow("super_admin", "admin"),
  markCommissionPaid
);

export default router;
