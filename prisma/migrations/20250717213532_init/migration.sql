-- CreateTable
CREATE TABLE "Fire" (
    "id" SERIAL NOT NULL,
    "location" TEXT NOT NULL,
    "severity" INTEGER NOT NULL,
    "reportedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Fire_pkey" PRIMARY KEY ("id")
);
