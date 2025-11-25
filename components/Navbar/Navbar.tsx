import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    return (
        <nav className='w-full m  h-16 px-7 py-2 flex items-center justify-between bg-black/90 backdrop-blur-md border-border/60'>
            <Link href={'/'} className='flex gap-2 items-center'>
                <h1 className='font-semibold text-1.5xl'>Slooze</h1>
            </Link>

            <div className='hidden md:flex items-center gap-9'>
                <a href="/dashboard" className='text-muted-foreground hover:text-muted'>
                    Dashboard
                </a>
                <a href="#" className='text-muted-foreground hover:text-muted'>
                    About
                </a>
                <a href="#" className='text-muted-foreground hover:text-muted'>
                    Contact
                </a>
            </div>
        </nav>
    )
}

export default Navbar