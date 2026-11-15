/*
  Warnings:

  - You are about to drop the `tb_status` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterEnum
ALTER TYPE "RequestStatus" ADD VALUE 'CANCELLED';

-- DropForeignKey
ALTER TABLE "tb_asset" DROP CONSTRAINT "tb_asset_statusId_fkey";

-- DropTable
DROP TABLE "tb_status";

-- CreateTable
CREATE TABLE "tb_asset_status" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tb_asset_status_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tb_asset_status_name_key" ON "tb_asset_status"("name");

-- AddForeignKey
ALTER TABLE "tb_asset" ADD CONSTRAINT "tb_asset_statusId_fkey" FOREIGN KEY ("statusId") REFERENCES "tb_asset_status"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
