-- AlterTable
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "learningScore" INTEGER NOT NULL DEFAULT 0;

-- CreateTable DailyLearningSelection
CREATE TABLE IF NOT EXISTS "daily_learning_selections" (
    "id" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "daily_learning_selections_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "daily_learning_selections_date_key" ON "daily_learning_selections"("date");
CREATE INDEX IF NOT EXISTS "daily_learning_selections_date_idx" ON "daily_learning_selections"("date");
CREATE INDEX IF NOT EXISTS "daily_learning_selections_questionId_idx" ON "daily_learning_selections"("questionId");

-- CreateTable UserDailyLearningRead
CREATE TABLE IF NOT EXISTS "user_daily_learning_reads" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "readAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_daily_learning_reads_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "user_daily_learning_reads_userId_date_key" ON "user_daily_learning_reads"("userId", "date");
CREATE INDEX IF NOT EXISTS "user_daily_learning_reads_userId_idx" ON "user_daily_learning_reads"("userId");
CREATE INDEX IF NOT EXISTS "user_daily_learning_reads_date_idx" ON "user_daily_learning_reads"("date");

-- AddForeignKey
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'user_daily_learning_reads_userId_fkey'
    ) THEN
        ALTER TABLE "user_daily_learning_reads" ADD CONSTRAINT "user_daily_learning_reads_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
END $$;
