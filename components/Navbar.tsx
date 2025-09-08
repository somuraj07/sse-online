import Image from 'next/image'
import React from 'react'
import MobileNav from './MobileNav'

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center fixed z-50 w-full bg-black px-6 lg:px-10 h-16">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Image
          src="/icons/logo.svg"
          alt="logo"
          width={32}
          height={32}
          className="max-sm:w-10 max-sm:h-10"
        />
        <p className="text-[26px] font-extrabold text-white max-sm:hidden">
          Online
        </p>
      </div>

      {/* Mobile / Other controls */}
      <div className="flex items-center gap-5">
        <MobileNav />
      </div>
    </nav>
  )
}

export default Navbar
