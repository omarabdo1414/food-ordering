-- CreateEnum
CREATE TYPE "public"."ExtraIngredients" AS ENUM ('CHEESE', 'PEPPERONI', 'MUSHROOMS', 'ONIONS', 'BACON', 'BLACK_OLIVES', 'GREEN_PEPPERS', 'PINEAPPLE', 'SPINACH', 'Tomato');

-- CreateTable
CREATE TABLE "public"."Extra" (
    "id" TEXT NOT NULL,
    "name" "public"."ExtraIngredients" NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "productId" TEXT NOT NULL,

    CONSTRAINT "Extra_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Extra" ADD CONSTRAINT "Extra_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
