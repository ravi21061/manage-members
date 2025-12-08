import { body, param } from "express-validator";
import { MemberStatus, PaymentStatus } from "@prisma/client";

export const memberIdValidation = [
    param('id')
        .notEmpty().withMessage('ID is required')
        .isInt().withMessage('ID should must be number')
];

export const addMemberValidation = [
    body('name')
        .notEmpty().withMessage('Name is required'),
    body('father_name')
        .notEmpty().withMessage('Father\'s name is required'),
    body('phone')
        .notEmpty().withMessage('Phone Number is required'),
    body('address')
        .notEmpty().withMessage('Address is required'),
    body('joined_date')
        .notEmpty().withMessage('Joined date is required')
        .isDate().withMessage('Invalid date'),
    body('seat_no')
        .customSanitizer(value => parseInt(value) > 0 ? value : 0),
    body('status')
        .notEmpty().withMessage('Status is required')
        .customSanitizer(value => value === MemberStatus.ACTIVE ? value : MemberStatus.INACTIVE)
];

export const updateMemberValidation = [
    body('name')
        .notEmpty().withMessage('Name is required'),
    body('father_name')
        .notEmpty().withMessage('Father\'s name is required'),
    body('phone')
        .notEmpty().withMessage('Phone Number is required'),
    body('address')
        .notEmpty().withMessage('Address is required'),
    body('joined_date')
        .notEmpty().withMessage('Joined date is required')
        .isDate().withMessage('Invalid date'),
    body('seat_no')
        .customSanitizer(value => parseInt(value) > 0 ? value : 0),
    body('status')
        .notEmpty().withMessage('Status is required')
        .customSanitizer(value => value === MemberStatus.ACTIVE ? value : MemberStatus.INACTIVE)
];

export const collectPaymentValidation = [
    body('payment_status')
        .notEmpty().withMessage('Payment Status is required')
        .isIn(Object.values(PaymentStatus)).withMessage('Invalid payment status'),
    body('invoice_year')
        .notEmpty().withMessage('Invoice year is required')
        .isInt().withMessage('Invoice year should must be number'),
    body('invoice_month')
        .notEmpty().withMessage('Invoice month is required')
        .isInt().withMessage('Invoice month must be number')
];
