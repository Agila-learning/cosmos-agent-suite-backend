import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Commission } from "../models/Commission";
import { AgentProfile } from "../models/AgentProfile";

export const listCommissions = async (req: AuthRequest, res: Response) => {
  try {
    const commissions = await Commission.find()
      .populate("agent", "agentCode level")
      .populate("deal")
      .lean();

    res.json(commissions);
  } catch (err) {
    console.error("List commissions error", err);
    res.status(500).send("Failed to load commissions");
  }
};

export const myCommissionSummary = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).send("Not authenticated");
    }

    const agentProfile = await AgentProfile.findOne({ user: req.user.id });
    if (!agentProfile) {
      return res.status(400).send("Agent profile not found");
    }

    const commissions = await Commission.find({ agent: agentProfile._id }).lean();

    const totalEarned = commissions.reduce((sum, c) => sum + c.amount, 0);
    const pending = commissions
      .filter((c) => c.payoutStatus === "pending")
      .reduce((sum, c) => sum + c.amount, 0);
    const paid = commissions
      .filter((c) => c.payoutStatus === "paid")
      .reduce((sum, c) => sum + c.amount, 0);

    res.json({
      totalEarned,
      pending,
      paid,
      count: commissions.length,
      items: commissions,
    });
  } catch (err) {
    console.error("My commission summary error", err);
    res.status(500).send("Failed to load commission summary");
  }
};

export const markCommissionPaid = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const commission = await Commission.findByIdAndUpdate(
      id,
      { payoutStatus: "paid", payoutDate: new Date() },
      { new: true }
    );

    if (!commission) {
      return res.status(404).send("Commission not found");
    }

    res.json(commission);
  } catch (err) {
    console.error("Mark commission paid error", err);
    res.status(500).send("Failed to update commission");
  }
};
