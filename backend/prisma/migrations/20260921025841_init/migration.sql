-- CreateEnum
CREATE TYPE "RequestStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "AssetLogAction" AS ENUM ('CREATED', 'UPDATED', 'ASSIGNED', 'RETURNED', 'REQUESTED', 'APPROVED', 'REJECTED', 'REPAIR', 'LOST', 'FOUND', 'DISPOSED');

-- CreateTable
CREATE TABLE "tb_user" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "roleId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tb_user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tb_role" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tb_role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tb_asset" (
    "id" SERIAL NOT NULL,
    "assetCode" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT,
    "brand" TEXT,
    "model" TEXT,
    "serialNumber" TEXT,
    "statusId" INTEGER NOT NULL,
    "purchaseDate" TIMESTAMP(3),
    "purchasePrice" DECIMAL(12,2),
    "warrantyUntil" TIMESTAMP(3),
    "location" TEXT,
    "description" TEXT,
    "imageUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tb_asset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tb_status" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tb_status_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tb_request" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "assetId" INTEGER NOT NULL,
    "reason" TEXT,
    "status" "RequestStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tb_request_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tb_asset_assignment" (
    "id" SERIAL NOT NULL,
    "assetId" INTEGER NOT NULL,
    "userId" INTEGER NOT NULL,
    "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "returnedAt" TIMESTAMP(3),

    CONSTRAINT "tb_asset_assignment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tb_asset_log" (
    "id" SERIAL NOT NULL,
    "assetId" INTEGER NOT NULL,
    "actorId" INTEGER,
    "targetUserId" INTEGER,
    "action" "AssetLogAction" NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tb_asset_log_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tb_user_email_key" ON "tb_user"("email");

-- CreateIndex
CREATE UNIQUE INDEX "tb_role_name_key" ON "tb_role"("name");

-- CreateIndex
CREATE UNIQUE INDEX "tb_asset_assetCode_key" ON "tb_asset"("assetCode");

-- CreateIndex
CREATE UNIQUE INDEX "tb_asset_serialNumber_key" ON "tb_asset"("serialNumber");

-- CreateIndex
CREATE UNIQUE INDEX "tb_status_name_key" ON "tb_status"("name");

-- AddForeignKey
ALTER TABLE "tb_user" ADD CONSTRAINT "tb_user_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "tb_role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_asset" ADD CONSTRAINT "tb_asset_statusId_fkey" FOREIGN KEY ("statusId") REFERENCES "tb_status"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_request" ADD CONSTRAINT "tb_request_userId_fkey" FOREIGN KEY ("userId") REFERENCES "tb_user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_request" ADD CONSTRAINT "tb_request_assetId_fkey" FOREIGN KEY ("assetId") REFERENCES "tb_asset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_asset_assignment" ADD CONSTRAINT "tb_asset_assignment_assetId_fkey" FOREIGN KEY ("assetId") REFERENCES "tb_asset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_asset_assignment" ADD CONSTRAINT "tb_asset_assignment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "tb_user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_asset_log" ADD CONSTRAINT "tb_asset_log_assetId_fkey" FOREIGN KEY ("assetId") REFERENCES "tb_asset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_asset_log" ADD CONSTRAINT "tb_asset_log_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "tb_user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tb_asset_log" ADD CONSTRAINT "tb_asset_log_targetUserId_fkey" FOREIGN KEY ("targetUserId") REFERENCES "tb_user"("id") ON DELETE SET NULL ON UPDATE CASCADE;
