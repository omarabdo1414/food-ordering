import React from 'react'
import Link from '../link';
import { Routes } from '../../constants/enums';
import Navbar from './Navbar';
import CartButton from './cart-button';

const Header = () => {
    return (
        <>
            <header className='py-4 md:py-6 bg-green-300'>
                <div className='container flex items-center justify-between'>
                    <Link href={Routes.ROOT} className='text-primary font-semibold text-2xl'>🍕Mono</Link>
                    <Navbar />
                    <CartButton />
                </div>
            </header>
        </>
    )
}

export default Header;