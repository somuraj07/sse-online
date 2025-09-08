"use client"
import { sidebarLinks } from '@/constant';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation'
import React from 'react'

const Sidebar = () => {
    const pathname = usePathname();

    return (
        <section className="sticky top-0 left-0 h-screen w-64 flex flex-col justify-between bg-black text-gray-200 pt-28 max-sm:hidden">
            <div className="flex flex-col gap-6 px-6">
                {sidebarLinks.map((link) => {
                    const isActive =
                        link.route === "/"
                            ? pathname === "/"
                            : pathname.startsWith(link.route);

                    return (
                        <Link
                            href={link.route}
                            key={link.label}
                            className={cn(
                                "flex items-center gap-4 p-4 rounded-lg transition-colors duration-200",
                                isActive
                                  ? "bg-red-600 text-white"
                                  : "hover:bg-red-500 hover:text-white"
                            )}
                        >
                            <Image
                                src={link.imgUrl}
                                alt={link.label}
                                width={24}
                                height={24}
                            />
                            <p className="text-lg font-semibold">{link.label}</p>
                        </Link>
                    );
                })}
            </div>
        </section>
    )
}

export default Sidebar;
