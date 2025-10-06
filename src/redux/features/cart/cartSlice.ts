
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@/redux/store";
import { Extra, Size } from "@/generated/prisma";

export type CartItem = {
    name: string;
    basePrice: number;
    image: string;
    id: string;
    quantity?: number;
    sizes?: Size;
    extras?: Extra[];
}

type cartState = {
    items: CartItem[];
}

const getInitialCartItems = (): CartItem[] => {
    if (typeof window !== "undefined") {
        const stored = localStorage.getItem("cartItems");
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (error) {
                console.error("Error parsing cart items:", error);
                localStorage.removeItem("cartItems"); // Clean up invalid data
            }
        }
    }
    return [];
};

const initialState: cartState = {
    items: getInitialCartItems(),
};

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addCartItem: (state, action: PayloadAction<CartItem>) => {
            const exesting_items = state.items.find((item) => item.id === action.payload.id);
            if (exesting_items) {
                exesting_items.quantity = (exesting_items.quantity || 0) + 1;
                exesting_items.sizes = action.payload.sizes;
                exesting_items.extras = action.payload.extras;
            }
            else {
                state.items.push({ ...action.payload, quantity: 1 });
            }
        },
        removeCartItem: (state, action: PayloadAction<{ id: string }>) => {
            const item = state.items.find((item) => item.id === action.payload.id);
            if (item) {
                item.quantity = (item.quantity || 0) - 1;
                if (item.quantity === 0) {
                    state.items = state.items.filter((item) => item.id !== action.payload.id);
                }
            }
            else {
                state.items = state.items.filter((item) => item.id !== action.payload.id);
            }
        },
        removeItemFromCart: (state, action: PayloadAction<{ id: string }>) => {
            state.items = state.items.filter((item) => item.id !== action.payload.id);
        },
        clearCart: (state) => {
            state.items = [];
        }
    }
});

export const { addCartItem, removeCartItem, removeItemFromCart, clearCart } = cartSlice.actions;

export default cartSlice.reducer;

export const selectCartItems = (state: RootState) => state.cart.items;

