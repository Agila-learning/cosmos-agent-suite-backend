import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import authRoutes from "./routes/auth.routes";
import agentRoutes from "./routes/agents.routes";
import leadRoutes from "./routes/leads.routes";
import dealRoutes from "./routes/deals.routes";
import commissionRoutes from "./routes/commissions.routes";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Cosmos Agent Suite backend is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/agents", agentRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/deals", dealRoutes);
app.use("/api/commissions", commissionRoutes);

const PORT = process.env.PORT || 4001;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server listening on port ${PORT}`);
  });
});
