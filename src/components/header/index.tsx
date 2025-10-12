import React from 'react'
import Link from '../link';
import Navbar from './Navbar';
import CartButton from './cart-button';
import { getCurrentLocal } from '@/lib/getCurrentLocal'
import getTrans from '@/lib/translation'
import LanguageSwitcher from './languag-switcher';

const Header = async () => {

    const locale = await getCurrentLocal();
    const {navbar} = await getTrans(locale);

    return (
        <>
            <header className='py-4 md:py-6 bg-green-300'>
                <div className='container flex items-center justify-between'>
                    <Link href={`/${locale}`} className='text-primary font-semibold text-2xl'>🍕Mono</Link>
                    <Navbar translation={navbar}/>
                    <LanguageSwitcher />
                    <CartButton />
                </div>
            </header>
        </>
    )
}

export default Header;