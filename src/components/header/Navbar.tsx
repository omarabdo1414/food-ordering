"use client";

import Link from '../link';
import { Routes, Pages } from '../../constants/enums';
import { Button, buttonVariants } from '../ui/button';
import { Menu, XIcon } from 'lucide-react';
import { useState } from 'react';

function Navbar() {
    const [openMenu, setOpenMenu] = useState(false);

    const links = [
        {id: crypto.randomUUID(), href: Routes.MENU, title: 'Menu'},
        {id: crypto.randomUUID(), href: Routes.ABOUT, title: 'About'},
        {id: crypto.randomUUID(), href: Routes.CONTACT, title: 'Contact'},
        {id: crypto.randomUUID(), href: `${Routes.AUTH}/${Pages.LOGIN}`, title: 'Login'},
    ]

    return (
        <nav className='flex-1 justify-end flex'>
            <Button
                variant="secondary"
                size="sm"
                className="lg:hidden z-5"
                onClick={() => setOpenMenu(!openMenu)}
            >
                <Menu className='!w-6 !h-6' />
            </Button>
            <ul className={`fixed lg:static
                ${openMenu ? 'left-0 z-50' : '-left-full'}
                px-10 py-20 top-0 lg:p-0 bg-background lg:bg-transparent transition-all duration-200 h-full lg:h-auto flex-col lg:flex-row w-full lg:w-auto flex items-start lg:items-center gap-10`}
                >
                <Button
                    variant="secondary"
                    size="sm"
                    className="absolute top-10 right-10 lg:hidden"
                    onClick={() => setOpenMenu(!openMenu)}
                >
                    <XIcon className='!w-6 !h-6' />
                </Button>
                {links.map(link => {
                    return (
                        <li key={link.id}>
                            <Link 
                                href={`${link.href}`} 
                                className={`${link.href === `${Routes.AUTH}/${Pages.LOGIN}` ? 
                                `${buttonVariants({size:"lg"})} !px-8 !rounded-full`: 
                                'text-accent hover:text-primary duration-200 transition-colors'} font-semibold`}>
                                {link.title}
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </nav>
    );
}

export default Navbar;