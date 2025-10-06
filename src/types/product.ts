import { Prisma } from "@/generated/prisma";

export type ProductWithRelations = Prisma.productGetPayload<{
    include: {
        sizes: true,
        extras: true
    }
}>