import express from "express";
import { getMonthlyReport } from "../controllers/report";

const router = express.Router();

router.get("/reports/monthly", getMonthlyReport);

export default router;