-- AlterEnum
ALTER TYPE "AssetLogAction" ADD VALUE 'CANCELLED';

-- AlterTable
ALTER TABLE "tb_asset_assignment" ADD COLUMN     "requestId" INTEGER;

-- AlterTable
ALTER TABLE "tb_asset_log" ADD COLUMN     "details" JSONB;

-- AlterTable
ALTER TABLE "tb_request" ADD COLUMN     "approvedById" INTEGER,
ADD COLUMN     "decidedAt" TIMESTAMP(3),
ADD COLUMN     "decisionNote" TEXT;

-- CreateIndex
CREATE INDEX "tb_asset_statusId_idx" ON "tb_asset"("statusId");

-- CreateIndex
CREATE INDEX "tb_asset_assignment_assignedById_idx" ON "tb_asset_assignment"("assignedById");

-- CreateIndex
CREATE INDEX "tb_asset_assignment_requestId_idx" ON "tb_asset_assignment"("requestId");

-- CreateIndex
CREATE INDEX "tb_asset_log_assetId_createdAt_idx" ON "tb_asset_log"("assetId", "createdAt");

-- CreateIndex
CREATE INDEX "tb_asset_log_actorId_idx" ON "tb_asset_log"("actorId");

-- CreateIndex
CREATE INDEX "tb_asset_log_targetUserId_idx" ON "tb_asset_log"("targetUserId");

-- CreateIndex
CREATE INDEX "tb_request_userId_idx" ON "tb_request"("userId");

-- CreateIndex
CREATE INDEX "tb_request_assetId_idx" ON "tb_request"("assetId");

-- CreateIndex
CREATE INDEX "tb_request_approvedById_idx" ON "tb_request"("approvedById");

-- CreateIndex
CREATE INDEX "tb_user_roleId_idx" ON "tb_user"("roleId");

-- AddForeignKey
ALTER TABLE "tb_request" ADD CONSTRAINT "tb_request_approvedById_fkey" FOREIGN KEY ("approvedById") REFERENCES "tb_user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_asset_assignment" ADD CONSTRAINT "tb_asset_assignment_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES "tb_request"("id") ON DELETE SET NULL ON UPDATE CASCADE;
