import express from "express";
import {
  addMember,
  deleteMember,
  getAllMembers,
  getMemberById,
  getLatestMembers,
  updateMember,
  collectPayment,
  generateDues,
  getMemberInvoices,
} from "../controllers/memberController";

// Validations 
import { addMemberValidation, collectPaymentValidation, memberIdValidation, updateMemberValidation } from "../validations/memberValidation";

const router = express.Router();

router.get("/members", getAllMembers);

router.get("/members/latestMembers", getLatestMembers);

router.get("/members/:id", memberIdValidation, getMemberById);

router.post("/members", addMemberValidation, addMember);

router.put("/members/:id", memberIdValidation, updateMemberValidation, updateMember);

router.delete("/members/:id", memberIdValidation, deleteMember);

router.post("/members/collectPayment/:id", memberIdValidation, collectPaymentValidation, collectPayment);

router.post("/members/generateDues", generateDues);

router.get("/members/:id/invoices", memberIdValidation, getMemberInvoices);

export default router;
