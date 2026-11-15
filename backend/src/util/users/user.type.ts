import { tb_user } from "src/generated/prisma/client";

export type SafeUser = Omit<tb_user, "password">;