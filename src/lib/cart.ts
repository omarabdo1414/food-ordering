import { CartItem } from "@/redux/features/cart/cartSlice"

export const deliveryFee = 5;

export const getCartQuantity = (cart: CartItem[]) => {
    return cart.reduce((quantity, item) => {
        return item.quantity! + quantity;
    }, 0);
}

export const getItemQuantity = (cart: CartItem[], id: string) => {
    return cart.find((item) => item.id === id)?.quantity || 0;
}

export const getSubTotal = (cart: CartItem[]) => {
    return cart.reduce((total, item) => {
        const extraTotal = item.extras?.reduce((sum, extra) => sum + (extra.price || 0), 0) || 0;
        const itemTotal = item.basePrice! + extraTotal + (item.sizes?.price || 0);
        return itemTotal * item.quantity! + total;
    }, 0);
}

export const getTotalAmount = (cart: CartItem[]) => {
    return getSubTotal(cart) + deliveryFee;
}


