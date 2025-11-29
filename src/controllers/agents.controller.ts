import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { User } from "../models/User";
import { AgentProfile } from "../models/AgentProfile";
import crypto from "crypto";

function generateAgentCode() {
  // simple random code like AG-3F7A9C
  return "AG-" + crypto.randomBytes(3).toString("hex").toUpperCase();
}

export const listAgents = async (req: AuthRequest, res: Response) => {
  try {
    const agents = await AgentProfile.find()
      .populate("user", "name email role status")
      .populate("parentAgent", "agentCode")
      .lean();

    res.json(agents);
  } catch (err) {
    console.error("List agents error", err);
    res.status(500).send("Failed to load agents");
  }
};

export const createAgent = async (req: AuthRequest, res: Response) => {
  try {
    const { name, email, password, level, parentAgentId, phone, region, notes } =
      req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).send("Email already registered");
    }

    const passwordHash = await cryptoPassword(password);

    const user = await User.create({
      name,
      email,
      passwordHash,
      role: "agent",
    });

    const agentCode = generateAgentCode();

    const agentProfile = await AgentProfile.create({
      user: user._id,
      agentCode,
      level: level || "Silver",
      parentAgent: parentAgentId || null,
      phone,
      region,
      notes,
    });

    res.status(201).json({
      id: agentProfile._id,
      agentCode,
      level: agentProfile.level,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Create agent error", err);
    res.status(500).send("Failed to create agent");
  }
};

async function cryptoPassword(password: string): Promise<string> {
  return bcryptHash(password);
}

// small wrapper so TypeScript is happy
import bcrypt from "bcryptjs";
async function bcryptHash(password: string) {
  return bcrypt.hash(password, 10);
}
