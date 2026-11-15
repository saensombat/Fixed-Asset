/*
  Warnings:

  - Added the required column `assignedById` to the `tb_asset_assignment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "tb_asset_assignment" ADD COLUMN     "assignedById" INTEGER NOT NULL;

-- CreateIndex
CREATE INDEX "tb_asset_assignment_assetId_idx" ON "tb_asset_assignment"("assetId");

-- CreateIndex
CREATE INDEX "tb_asset_assignment_userId_idx" ON "tb_asset_assignment"("userId");

-- AddForeignKey
ALTER TABLE "tb_asset_assignment" ADD CONSTRAINT "tb_asset_assignment_assignedById_fkey" FOREIGN KEY ("assignedById") REFERENCES "tb_user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
