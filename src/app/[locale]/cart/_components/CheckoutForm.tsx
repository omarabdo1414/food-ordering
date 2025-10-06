"use client";

import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import formatCurrency from '@/lib/formaters'
import { getTotalAmount } from '@/lib/cart'
import { useAppSelector } from '@/redux/hooks'
import { selectCartItems } from '@/redux/features/cart/cartSlice'

function CheckoutForm() {
  const cart = useAppSelector(selectCartItems);
  const totalAmount = getTotalAmount(cart);
  return (
    cart && cart.length > 0 && (
      <div className='grid gap-6 bg-gray-100 p-4 rounded-lg'>
      <h2 className='text-2xl font-semibold text-black'>Checkout</h2>
      <form action="" className='grid gap-6 bg-white p-4 rounded-lg'>
        <div className='grid gap-4'>
          <h3 className='text-xl font-semibold text-black'>Pay by card</h3>
          <hr />
          
          <div className='grid gap-1'>
            <Label htmlFor="phone" className='text-center'>
              Phone
            </Label>
            <Input type="tel" name="phone" id="phone" placeholder="Enter your phone number" />
          </div>
          <div className="grid gap-1">
            <Label htmlFor="postalCode" className='text-center'>
              Postal Code
            </Label>
            <Input
              type="text"
              name="postalCode"
              id="postalCode"
              placeholder="Enter your postal code" />
          </div>
          <div className="grid gap-1">
            <Label htmlFor="city" className='text-center'>
              City
            </Label>
            <Input
              type="text"
              name="city"
              id="city"
              placeholder="Enter your city" />
          </div>
          <div className='grid gap-1'>
            <Label htmlFor="address" className='text-center'>
              Address
            </Label>
            <Textarea
              name="address"
              id="address"
              placeholder="Enter your address"
              className='resize-none' />
          </div>
          <div className='grid gap-1'>
            <Label htmlFor="country" className='text-center'>
              Country
            </Label>
            <Input
              type="text"
              name="country"
              id="country"
              placeholder="Enter your country" />
          </div>
          <span>Amount</span>
          <div className='flex flex-col gap-2 border p-4 rounded-[8px]'>
            <div className='flex items-center gap-2 border-b pb-3 justify-between'>
              <div className='flex items-center gap-4'>
                <Checkbox />
                <p>Enter amount</p>
              </div>
              <span className='rounded-[4px] w-16'>
                {/* <Input value={formatCurrency(0.00)} /> */}
              </span>
            </div>
            <div className='flex items-center gap-2 justify-between'>
              <div className='flex items-center gap-4'>
                <Checkbox />
                <p>Unpaid balance</p>
              </div>
              <span>{formatCurrency(totalAmount)}</span>
            </div>
          </div>
          <hr />
          <div className='flex items-center justify-between'>
            <p>Payment Total</p>
            <span>{formatCurrency(totalAmount)}</span>
          </div>
          <Button type="submit">Checkout</Button>
        </div>
      </form>
    </div>
    )
  );
}

export default CheckoutForm;