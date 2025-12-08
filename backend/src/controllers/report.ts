import { Request, Response } from "express";
import { PrismaClient, PaymentStatus } from "@prisma/client";
import sendResponse from "../utils/Response";

const prisma = new PrismaClient();

export const getMonthlyReport = async (req: Request, res: Response) => {
    try {
        const date = req.query.date as string;
        // Import the PaymentStatus enum from your Prisma client

        let payment_status = req.query.payment_status as PaymentStatus | undefined;
        const reportDate = new Date(date);
        const month = reportDate.getMonth() + 1; // Months are 0-indexed
        const year = reportDate.getFullYear();

        payment_status = payment_status || PaymentStatus.pending;

        // Fetch invoices based on month, year, and payment status
        const report = await prisma.member.findMany({
            where: {
                invoices: {
                    some: {
                        payment_status: payment_status,
                        invoice_month: {
                            lte: month
                        },
                        invoice_year: {
                            lte: year
                        }
                    }
                }
            }, 
            include: {
                invoices: {
                    where: {
                        payment_status: payment_status,
                        invoice_month: {
                            lte: month
                        },
                        invoice_year: {
                            lte: year
                        }
                    },
                    select: {
                        invoice_month: true, 
                        invoice_year: true,
                        payment_status: true
                    }
                }
            }
        });
        sendResponse(res, 200, true, report, "");
    } catch (error) {
        sendResponse(res, 404, false, [], "Failed to generate monthly report");
    }
}