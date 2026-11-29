-- AlterEnum: Add REFUNDED to PurchaseStatus
-- Safe, additive DDL migration
ALTER TYPE "PurchaseStatus" ADD VALUE IF NOT EXISTS 'REFUNDED';
