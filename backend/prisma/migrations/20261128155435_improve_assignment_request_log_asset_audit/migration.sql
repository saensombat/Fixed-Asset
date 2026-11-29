-- AlterTable
ALTER TABLE "tb_asset" ADD COLUMN     "createdById" INTEGER,
ADD COLUMN     "updatedById" INTEGER;

-- CreateIndex
CREATE INDEX "tb_asset_createdById_idx" ON "tb_asset"("createdById");

-- CreateIndex
CREATE INDEX "tb_asset_updatedById_idx" ON "tb_asset"("updatedById");

-- AddForeignKey
ALTER TABLE "tb_asset" ADD CONSTRAINT "tb_asset_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "tb_user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_asset" ADD CONSTRAINT "tb_asset_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "tb_user"("id") ON DELETE SET NULL ON UPDATE CASCADE;
