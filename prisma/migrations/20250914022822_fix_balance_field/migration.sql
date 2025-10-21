/*
  Warnings:

  - You are about to drop the column `Balance` on the `accounts` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."accounts" DROP COLUMN "Balance",
ADD COLUMN     "balance" DECIMAL(65,30) NOT NULL DEFAULT 0;
