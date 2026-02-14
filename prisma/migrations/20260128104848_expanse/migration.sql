/*
  Warnings:

  - Made the column `expenseDate` on table `expense` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `expense` MODIFY `expenseDate` DATETIME(3) NOT NULL;
