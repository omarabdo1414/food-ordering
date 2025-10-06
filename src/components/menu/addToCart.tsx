"use client";

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

import { Label } from "@radix-ui/react-label";
import {
    RadioGroup,
    RadioGroupItem,
} from "@/components/ui/radio-group"


import Image from "next/image";
import formatCurrency from "@/lib/formaters";
import { Checkbox } from "@/components/ui/checkbox";

import { Size, Extra, ProductSizes } from '@/generated/prisma';
import { ProductWithRelations } from "@/types/product";

import { useState } from "react";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { removeCartItem, removeItemFromCart, selectCartItems } from "@/redux/features/cart/cartSlice";
import { addCartItem } from "@/redux/features/cart/cartSlice";
import { getItemQuantity } from "@/lib/cart";

function AddToCart({ item }: { item: ProductWithRelations }) {
    // Get default size from cart
    const cart = useAppSelector(selectCartItems);
    const defaultSize = cart.find((cartItem) => cartItem.id === item.id)?.sizes
        || item.sizes.find((size) => size.name === ProductSizes.SMALL);
    // Set default size
    const [selectedSize, setSelectedSize] = useState<Size | null>(defaultSize!);

    // Get default extra from cart
    const defaultExtra = cart.find((cartItem) => cartItem.id === item.id)?.extras || [];
    // Set default extra
    const [selectedExtras, setSelectedExtras] = useState<Extra[]>(defaultExtra);

    // Total price
    let totalPrice = item.basePrice;
    if (selectedSize) {
        totalPrice += selectedSize.price;
    }
    if (selectedExtras.length > 0) {
        totalPrice += selectedExtras.reduce((total, extra) => total + extra.price, 0);
    }

    // Dispatch add to cart action
    const dispatch = useAppDispatch();

    // Add to cart logic
    const handleAddToCart = () => {
        dispatch(addCartItem({
            basePrice: item.basePrice,
            name: item.name,
            image: item.image,
            id: item.id,
            sizes: selectedSize,
            extras: selectedExtras,
        }))
    }

    // Get item quantity
    const quantity = getItemQuantity(cart, item.id);

    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <Button
                        type="button"
                        size="lg"
                        className="mt-4 text-white rounded-full !px-8 cursor-pointer"
                    >Add to Cart</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
                    <DialogHeader className="flex items-center">
                        <Image
                            src={item.image}
                            alt={item.name}
                            className='object-cover'
                            width={200}
                            height={200}
                        />
                        <DialogTitle>{item.name}</DialogTitle>
                        <DialogDescription className="text-center">
                            {item.description}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-10">
                        <div className="space-y-4 text-center">
                            <Label htmlFor="pick-size">Pick your Size</Label>
                            <PickSize sizes={item.sizes} item={item} selectedSize={selectedSize} setSelectedSize={setSelectedSize} />
                        </div>
                        <div className="space-y-4 text-center">
                            <Label htmlFor="pick-extra">Any Extras?</Label>
                            <Extras extras={item.extras} selectedExtras={selectedExtras} setSelectedExtras={setSelectedExtras} />
                        </div>
                    </div>
                    <DialogFooter>
                        {quantity === 0 ? (<Button
                            type="submit"
                            className="w-full h-10 rounded-full cursor-pointer"
                            onClick={handleAddToCart}
                        >
                            Add to Cart {formatCurrency(totalPrice)}
                        </Button>) : (
                            <ChooseQuantity quantity={quantity} selectedExtras={selectedExtras} selectedSize={selectedSize} item={item} />
                        )}

                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
}

function PickSize({ sizes, item, selectedSize, setSelectedSize }: { sizes: Size[], item: ProductWithRelations, selectedSize: Size | null, setSelectedSize: React.Dispatch<React.SetStateAction<Size>>; }) {
    return (
        <RadioGroup defaultValue="comfortable" className="mt-3">
            {sizes.map((size: Size) => {
                return (
                    <div className="flex items-center gap-3 space-x-2 border border-gray-300 rounded-md p-2 bg-gray-50" key={size.id}>
                        <RadioGroupItem value={selectedSize?.name} checked={selectedSize?.id === size.id} id={size.id} onClick={() => setSelectedSize(size)} />
                        <Label htmlFor={size.id}>{size.name} {formatCurrency(item.basePrice)} {size.price > 0 && `+ ${formatCurrency(size.price)}`}</Label>
                    </div>
                );
            })}
        </RadioGroup>
    );
}

function Extras({ extras, selectedExtras, setSelectedExtras }: { extras: Extra[], selectedExtras: Extra[], setSelectedExtras: React.Dispatch<React.SetStateAction<Extra[]>> }) {
    const dedupedExtras = Array.from(
        new Map(extras.map(e => [`${e.productId}-${e.name}`, e])).values()
    );
    const handleExtra = (extra: Extra) => {
        setSelectedExtras((prev) => {
            if (prev.find((e) => e.id === extra.id)) {
                return prev.filter((e) => e.id !== extra.id);
            } else {
                return [...prev, extra];
            }
        });
    }
    return (
        dedupedExtras.map((extra: Extra) => {
            return (
                <div key={extra.id} className="flex items-center gap-3 space-x-2 border border-gray-300 rounded-md p-2 bg-gray-50 py-3 mt-3">
                    <Checkbox id={extra.id} checked={Boolean(selectedExtras.find((e) => e.id === extra.id))} onClick={() => handleExtra(extra)} />
                    <Label htmlFor={extra.id}
                        className="text-sm font-medium leading-1 peer-disabled::cursor-not-allowed peer-disabled:opacity-70"
                    >{extra.name} {formatCurrency(extra.price)} </Label>
                </div>
            );
        })
    );
}

const ChooseQuantity = ({
    quantity,
    item,
    selectedExtras,
    selectedSize,
}: {
    quantity: number;
    selectedExtras: Extra[];
    selectedSize: Size;
    item: ProductWithRelations;
}) => {
    const dispatch = useAppDispatch();
    return (
        <div className='flex items-center flex-col gap-2 mt-4 w-full'>
            <div className='flex items-center justify-center gap-2'>
                <Button onClick={() => dispatch(removeCartItem({
                    id: item.id
                }))}>
                    -
                </Button>
                <div>
                    <span className='text-black'>{quantity} in cart</span>
                </div>
                <Button 
                    onClick={() => dispatch(addCartItem({
                        basePrice: item.basePrice,
                        id: item.id,
                        image: item.image,
                        name: item.name,
                        extras: selectedExtras,
                        sizes: selectedSize,
                }))}>
                    +
                </Button>
            </div>
            <Button
                onClick={() => dispatch(removeItemFromCart({
                    id: item.id
                }))}
            >
                Remove
            </Button>
        </div>
    );
};


export default AddToCart;