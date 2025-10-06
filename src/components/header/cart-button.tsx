"use client";

import Link from "../link";
import { Routes } from "@/constants/enums";
import { getCartQuantity } from "@/lib/cart";
import { ShoppingCart } from "lucide-react";
import { useAppSelector } from "@/redux/hooks";
import { selectCartItems } from "@/redux/features/cart/cartSlice";


function CartButton() {
  const cart = useAppSelector(selectCartItems);
  const quantity = getCartQuantity(cart);
  return (
    <Link href={Routes.CART} className="relative block group ml-2">
        <span className="absolute top-[-12px] right-[-12px] w-5 h-5 text-xs text-white flex items-center justify-center rounded-full bg-primary">{quantity}</span>
        <ShoppingCart className="text-accent duration-200 transition-colors !w-8 !h-8 group-hover:text-primary" />
    </Link>
  )
}

export default CartButton;