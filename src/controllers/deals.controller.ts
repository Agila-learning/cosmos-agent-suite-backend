import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Deal } from "../models/Deal";
import { Lead } from "../models/Lead";
import { AgentProfile } from "../models/AgentProfile";
import { Commission } from "../models/Commission";

export const listDeals = async (req: AuthRequest, res: Response) => {
  try {
    const deals = await Deal.find()
      .populate("lead")
      .populate("agent", "agentCode level")
      .lean();

    res.json(deals);
  } catch (err) {
    console.error("List deals error", err);
    res.status(500).send("Failed to load deals");
  }
};

export const listMyDeals = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).send("Not authenticated");
    }

    const agentProfile = await AgentProfile.findOne({ user: req.user.id });
    if (!agentProfile) {
      return res.status(400).send("Agent profile not found");
    }

    const deals = await Deal.find({ agent: agentProfile._id })
      .populate("lead")
      .lean();

    res.json(deals);
  } catch (err) {
    console.error("List my deals error", err);
    res.status(500).send("Failed to load deals");
  }
};

export const createDeal = async (req: AuthRequest, res: Response) => {
  try {
    const { leadId, amount, status, notes, commissionAmount } = req.body;

    if (!req.user) {
      return res.status(401).send("Not authenticated");
    }

    const lead = await Lead.findById(leadId);
    if (!lead) {
      return res.status(404).send("Lead not found");
    }

    // Find the agent profile of the current user
    const agentProfile = await AgentProfile.findOne({ user: req.user.id });
    if (!agentProfile) {
      return res.status(400).send("Agent profile not found for this user");
    }

    const deal = await Deal.create({
      lead: lead._id,
      agent: agentProfile._id,
      amount,
      status: status || "won",
      closedAt: status === "won" ? new Date() : undefined,
      notes,
    });

    let commission = null;

    // If frontend sends a commissionAmount, create a commission record
    if (typeof commissionAmount === "number" && commissionAmount > 0) {
      commission = await Commission.create({
        deal: deal._id,
        agent: agentProfile._id,
        amount: commissionAmount,
      });
    }

    res.status(201).json({ deal, commission });
  } catch (err) {
    console.error("Create deal error", err);
    res.status(500).send("Failed to create deal");
  }
};
