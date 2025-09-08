"use client"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { sidebarLinks } from "@/constant"
import { cn } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

const MobileNav = () => {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Image
          src="/icons/hamburger.svg"
          alt="menu"
          width={32}
          height={32}
          className="cursor-pointer sm:hidden"
        />
      </SheetTrigger>

      <SheetContent side="left" className="border-none bg-black text-gray-200">
        {/* Logo */}
        <div className="flex items-center gap-2 px-6 pt-6">
          <Image src="/icons/logo.svg" alt="logo" width={32} height={32} />
          <p className="text-[26px] font-extrabold text-red-600">Online</p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-6 mt-10 px-6">
          {sidebarLinks.map((link) => {
            const isActive =
              link.route === "/"
                ? pathname === "/"
                : pathname.startsWith(link.route);

            return (
              <SheetClose asChild key={link.label}>
                <Link
                  href={link.route}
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
              </SheetClose>
            );
          })}
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default MobileNav;
