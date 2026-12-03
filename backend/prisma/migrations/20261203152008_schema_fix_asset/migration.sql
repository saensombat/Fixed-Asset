/*
  Warnings:

  - The values [REQUESTED,APPROVED,REJECTED,CANCELLED] on the enum `AssetLogAction` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `requestId` on the `tb_asset_assignment` table. All the data in the column will be lost.
  - You are about to drop the `tb_request` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "AssetLogAction_new" AS ENUM ('CREATED', 'UPDATED', 'ASSIGNED', 'RETURNED', 'REPAIR', 'LOST', 'FOUND', 'DISPOSED');
ALTER TABLE "tb_asset_log" ALTER COLUMN "action" TYPE "AssetLogAction_new" USING ("action"::text::"AssetLogAction_new");
ALTER TYPE "AssetLogAction" RENAME TO "AssetLogAction_old";
ALTER TYPE "AssetLogAction_new" RENAME TO "AssetLogAction";
DROP TYPE "public"."AssetLogAction_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "tb_asset_assignment" DROP CONSTRAINT "tb_asset_assignment_requestId_fkey";

-- DropForeignKey
ALTER TABLE "tb_request" DROP CONSTRAINT "tb_request_approvedById_fkey";

-- DropForeignKey
ALTER TABLE "tb_request" DROP CONSTRAINT "tb_request_assetId_fkey";

-- DropForeignKey
ALTER TABLE "tb_request" DROP CONSTRAINT "tb_request_userId_fkey";

-- DropIndex
DROP INDEX "tb_asset_assignment_requestId_idx";

-- AlterTable
ALTER TABLE "tb_asset_assignment" DROP COLUMN "requestId";

-- DropTable
DROP TABLE "tb_request";

-- DropEnum
DROP TYPE "RequestStatus";
