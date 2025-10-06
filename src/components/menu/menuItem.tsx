import React from 'react'
import Image from 'next/image';
import formatCurrency from '@/lib/formaters';
import AddToCart from './addToCart';

// Database
import { ProductWithRelations } from '@/types/product';

function MenuItem( { item }: { item: ProductWithRelations }) {
    return (
        <li key={item.id} className='flex flex-col items-center border p-4 rounded-lg shadow-md'>
            <div className='w-[200px] h-48'>
                <Image
                    src={item.image}
                    alt={item.name}
                    className='object-cover max-h-full w-[200px] mx-auto'
                    width={300}
                    height={200}
                />
            </div>
            <div className='flex items-center justify-between my-4 gap-10'>
                <h4 className='font-semibold text-xl my-3'>{item.name}</h4>
                <strong className='text-accent'>
                    {formatCurrency(item.basePrice)}
                </strong>
            </div>
            <AddToCart item={item} />
        </li>
    )
}

export default MenuItem;