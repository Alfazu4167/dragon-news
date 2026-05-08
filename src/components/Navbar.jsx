'use client'

import React from 'react';
import NavLink from './NavLink';
import Image from 'next/image';
import userIcon from "@/assets/user.png"
import Link from 'next/link';
import { authClient } from '@/lib/auth-client';

const Navbar = () => {

    const { data: session, isPending } = authClient.useSession()
    const user = session?.user;
  
    return (
        <div className='container mx-auto flex justify-between mt-5'>
            <div></div>
            <ul className='flex justify-between items-center gap-4 text-gray-600'>
                <NavLink href={"/category/01"}>Home</NavLink>
                <NavLink href={"/about"}>About</NavLink>
                <NavLink href={"/career"}>Career</NavLink>
            </ul>
            {isPending ? <span className="loading loading-spinner loading-lg"></span> :
                user ? <div className='flex justify-between items-center gap-3 '>
                    <h2>{user.name}</h2>
                    <Image src={user?.image} alt={user?.name} width={40} height={40}></Image>
                    <Link href={'/'}><button className='btn bg-gray-700 text-white' onClick={async () => await authClient.signOut()}>Logout</button>
                    </Link>
                </div> : <Link href={'/login'}><button className='btn bg-gray-700 text-white'>Login</button>
                </Link>
            }

        </div>
    );
};

export default Navbar;