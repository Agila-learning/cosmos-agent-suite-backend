import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Lead } from "../models/Lead";
import { AgentProfile } from "../models/AgentProfile";

export const listLeads = async (req: AuthRequest, res: Response) => {
  try {
    const leads = await Lead.find()
      .populate("createdByAgent", "agentCode level")
      .lean();

    res.json(leads);
  } catch (err) {
    console.error("List leads error", err);
    res.status(500).send("Failed to load leads");
  }
};

export const createLead = async (req: AuthRequest, res: Response) => {
  try {
    const { candidateName, candidatePhone, candidateEmail, potentialRevenue } =
      req.body;

    // here we assume: req.user.id -> User -> AgentProfile
    const agentProfile = await AgentProfile.findOne({ user: req.user?.id });
    if (!agentProfile) {
      return res.status(400).send("Agent profile not found for this user");
    }

    const lead = await Lead.create({
      createdByAgent: agentProfile._id,
      candidateName,
      candidatePhone,
      candidateEmail,
      potentialRevenue,
    });

    res.status(201).json(lead);
  } catch (err) {
    console.error("Create lead error", err);
    res.status(500).send("Failed to create lead");
  }
};

export const updateLeadStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // new | in_progress | converted | lost

    const lead = await Lead.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!lead) {
      return res.status(404).send("Lead not found");
    }

    res.json(lead);
  } catch (err) {
    console.error("Update lead status error", err);
    res.status(500).send("Failed to update status");
  }
};
