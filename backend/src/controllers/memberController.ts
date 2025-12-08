import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

import sendResponse from "../utils/Response";
import { validationResult } from "express-validator";

const prisma = new PrismaClient();

// Utility: parse request params safely
const parseId = (id: string) => {
  const num = Number(id);
  if (isNaN(num)) throw new Error("Invalid ID");
  return num;
};

// GET all members
export const getAllMembers = async (_req: Request, res: Response) => {
  try {
    const members = await prisma.member.findMany();
    sendResponse(res, 200, true, members);
  } catch (error) {
    sendResponse(res, 500, false, null, "Failed to fetch members");
  }
};

// GET member by ID
export const getMemberById = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendResponse(res, 400, false, errors, errors.array()[0].msg);
    }
    const id = parseId(req.params.id);

    const member = await prisma.member.findUnique({ where: { id } });

    if (!member) return sendResponse(res, 404, false, null, "Member not found");

    sendResponse(res, 200, true, member);
  } catch (error) {
    sendResponse(res, 400, false, null, error instanceof Error ? error.message : "Failed to fetch members");
  }
};

// Latest Members
export const getLatestMembers = async (req: Request, res: Response) => {
  try {
    const members = await prisma.member.findMany({
      take: 10,
      orderBy: {
        id: 'desc'
      }
    });
    
    sendResponse(res, 200, true, members, "Fetched latest members");
  } catch (error) {
    sendResponse(res, 404, false, [], "Failed to fetch latest Members");
  }
}

// CREATE new member
export const addMember = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendResponse(res, 400, false, errors, errors.array()[0].msg);
    }

    const {name, father_name, phone, address, joined_date, seat_no, status} = req.body;

    const newMember = await prisma.member.create({
      data: {
        name,
        father_name,
        phone: phone,
        address,
        joined_date: new Date(joined_date),
        seat_no: Number(seat_no),
        status: status === "INACTIVE" ? status : "ACTIVE",
      },
    });

    sendResponse(res, 201, true, newMember, "Member created successfully");
  } catch (error) {
    sendResponse(res, 500, false, null, "Failed to create member");
  }
};

// UPDATE a member
export const updateMember = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendResponse(res, 400, false, errors, errors.array()[0].msg);
    }
    const id = parseId(req.params.id);
    const { name, father_name, phone, address, joined_date, seat_no, status } = req.body;

    const updated = await prisma.member.update({
      where: { id },
      data: {
        name,
        father_name,
        phone: phone,
        address,
        joined_date: new Date(joined_date),
        seat_no: Number(seat_no),
        status: status === "INACTIVE" ? status : "ACTIVE",
      },
    });

    sendResponse(res, 200, true, updated, "Member updated successfully");
  } catch (error) {
    sendResponse(res, 500, false, null, "Failed to update member");
  }
};

// DELETE a member
export const deleteMember = async (req: Request, res: Response) => {
  try {
    const id = parseId(req.params.id);
    const member = await prisma.member.findUnique({ where: { id } });
    console.log("Deleting member with id:", member);

    if (!member) {
      return sendResponse(res, 404, false, null, "Member not found");
    }

    await prisma.invoiceMark.deleteMany({ where: { memberId: id } });
    await prisma.member.delete({ where: { id } });

    sendResponse(res, 200, true, null, `Member with id ${id} deleted`);
  } catch (error) {
    sendResponse(res, 500, false, null, "Failed to delete member");
  }
};

// collect payment
export const collectPayment = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendResponse(res, 400, false, errors, errors.array()[0].msg);
    }

    const memberId = parseId(req.params.id);
    const { payment_status, invoice_year, invoice_month } = req.body;

    const member = await prisma.member.findUnique({
      where: { id: Number(memberId) },
    });

    if (!member) {
      return sendResponse(res, 404, false, null, "Member not found");
    }

    const existingInvoice = await prisma.invoiceMark.findFirst({
      where: {
        memberId: Number(memberId),
        invoice_year: Number(invoice_year),
        invoice_month: Number(invoice_month),
      },
    });

    if (!existingInvoice) {
      const start_date = new Date(invoice_year, invoice_month - 1, member.joined_date.getDate() || 1); 
      const end_date = new Date(invoice_year, invoice_month, member.joined_date.getDate() || 1);

      // generate new invoice if not exists
      await prisma.invoiceMark.create({
        data: {
          memberId: Number(memberId),
          payment_status: payment_status,
          invoice_year: Number(invoice_year),
          invoice_month: Number(invoice_month),
          start_date,
          end_date,
        },
      });

      return sendResponse(res, 201, true, null, "Payment collected successfully");
    }

    await prisma.invoiceMark.update({
      where: { id: existingInvoice.id },
      data: {
        payment_status: payment_status,
      },
    });

    sendResponse(res, 200, true, null, "Payment collected successfully");
  } catch (error) {
    sendResponse(res, 500, false, null, "Failed to collect payment");
  }
};

export const generateDues = async (req: Request, res: Response) => {
  try {
    const members = await prisma.member.findMany();
    const allInvoices = await prisma.invoiceMark.findMany({
      where: { memberId: { in: members.map((m) => m.id) } },
    });

    for (const member of members) {
      // Check if an invoice already exists for the current month
      const existingInvoice = allInvoices.find(
        (invoice) =>
          invoice.memberId === member.id &&
          invoice.invoice_year === new Date().getFullYear() &&
          invoice.invoice_month === new Date().getMonth() + 1
      );

      if (existingInvoice) continue; // Skip if invoice already exists

      // generate all new invoice from last invoice to till this year month of each member 
      const lastInvoice = allInvoices
        .filter((invoice) => invoice.memberId === member.id)
        .sort(
          (a, b) =>
            new Date(b.end_date).getTime() - new Date(a.end_date).getTime()
        )[0];
      let startDate = lastInvoice
        ? new Date(lastInvoice.end_date)
        : new Date(member.joined_date);
      startDate.setDate(startDate.getDate() + 1); // Start from the next day
      const today = new Date();
      while (
        startDate.getFullYear() < today.getFullYear() ||
        (startDate.getFullYear() === today.getFullYear() &&
          startDate.getMonth() <= today.getMonth())
      ) {
        const endDate = new Date(
          startDate.getFullYear(),
          startDate.getMonth() + 1,
          member.joined_date.getDate() || 1 - 1
        ); // Last day of the month
        await prisma.invoiceMark.create({
          data: {
            memberId: member.id,
            payment_status: "unpaid",
            invoice_year: startDate.getFullYear(),
            invoice_month: startDate.getMonth() + 1,
            start_date: startDate,
            end_date: endDate,
          },
        });
        startDate = new Date(endDate);
        startDate.setDate(startDate.getDate() + 1); // Move to the next day after end date
      }
    }
    sendResponse(res, 200, true, null, "Dues generated successfully");
  } catch (error) {
    sendResponse(res, 500, false, null, "Failed to generate dues");
  }
};

export const getMemberInvoices = async (req: Request, res: Response) => {
  try {
    const id = parseId(req.params.id);
    const invoices = await prisma.invoiceMark.findMany({ where: { memberId: id } });
    sendResponse(res, 200, true, invoices);
  } catch (error) {
    sendResponse(res, 500, false, null, "Failed to fetch invoices");
  }
};