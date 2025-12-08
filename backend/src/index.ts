import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import session from "express-session";

import authRoutes from "./routes/authRoute";
import memberRoutes from "./routes/memberRoute";
import userRoutes from "./routes/userRoute";
import reportRoutes from "./routes/reportRoute";
import testRoutes from "./routes/test";

// middlewares 
import { checkDatabase } from "./middlewares/dbCheck";
import { authenticate } from "./middlewares/authenticate";

dotenv.config();
const prisma = new PrismaClient();
const app = express();
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'default_secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Set to true if using HTTPS
}))

const PORT = process.env.PORT || 4000;

app.use(checkDatabase);

// app.use('/api', authenticate, testRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", authenticate, memberRoutes);
app.use("/api", authenticate, userRoutes);
app.use("/api", authenticate, reportRoutes);

app.get("/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Backend listening on ${PORT}`);
});
