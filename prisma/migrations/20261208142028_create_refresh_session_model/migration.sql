-- CreateTable
CREATE TABLE "refreshSessions" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "tokenHash" CHAR(64) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "revokedAt" TIMESTAMP(3),

    CONSTRAINT "refreshSessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "refreshSessions_tokenHash_key" ON "refreshSessions"("tokenHash");

-- CreateIndex
CREATE INDEX "refreshSessions_userId_idx" ON "refreshSessions"("userId");

-- AddForeignKey
ALTER TABLE "refreshSessions" ADD CONSTRAINT "refreshSessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
