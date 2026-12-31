"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [["/", "Home"], ["/browse", "Browse Ebooks"], ["/dashboard", "Dashboard"], ["/login", "Login"]];

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-[#1d2142] text-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between p-4">
        <Link href="/" className="font-serif text-2xl font-bold">Fable</Link>
        <button className="text-2xl md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 pt-3 md:flex md:w-auto md:flex-row md:gap-6 md:pt-0`}>
          {links.map(([href, label]) => (
            <li key={href}>
              <Link href={href} onClick={() => setOpen(false)} className={path === href ? "text-amber-300 underline" : ""}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}