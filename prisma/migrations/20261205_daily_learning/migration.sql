-- AlterTable: add only learningScore and lastLearnDate to users
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "learningScore" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "lastLearnDate" TEXT;

-- Clean up any unused auxiliary daily learning tables
DROP TABLE IF EXISTS "user_daily_learning_reads";
DROP TABLE IF EXISTS "daily_learning_selections";
