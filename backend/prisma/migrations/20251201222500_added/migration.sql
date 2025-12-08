-- AlterTable
ALTER TABLE `invoice_mark` MODIFY `payment_status` ENUM('paid', 'unpaid', 'pending') NOT NULL;
