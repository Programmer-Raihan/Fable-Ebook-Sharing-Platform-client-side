
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

const links = [
  ["/", "Home"],
  ["/browse", "Browse Ebooks"],
];

function MenuIcon({ open }) {
  return open ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-6">
      <path d="m18 6-12 12M6 6l12 12" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-6">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data: session } = authClient.useSession();

  async function handleAuth() {
    setOpen(false);
    if (!session) return router.push("/login");
    await authClient.signOut();
    router.replace("/");
  }

  return (
    <header className="sticky top-0 z-50 bg-[#1d2142] text-white shadow-lg">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-serif text-2xl font-bold">
          Fable<span className="text-amber-300">.</span>
        </Link>

        <Button
          isIconOnly
          variant="ghost"
          className="text-white md:hidden"
          aria-label="Toggle menu"
          onPress={() => setOpen(!open)}
        >
          <MenuIcon open={open} />
        </Button>

        <div className={`${open ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-5 bg-[#1d2142] px-5 py-5 md:static md:flex md:w-auto md:flex-row md:items-center md:bg-transparent md:p-0`}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`text-sm transition hover:text-amber-200 ${
                path === href || (href !== "/" && path.startsWith(href + "/"))
                  ? "font-semibold text-amber-300"
                  : "text-white/80"
              }`}
            >
              {label}
            </Link>
          ))}

          <Button
            size="sm"
            className="bg-amber-300 font-semibold text-[#1d2142] hover:bg-amber-200"
            onPress={handleAuth}
          >
            {session ? "Logout" : "Login"}
          </Button>
        </div>
      </nav>
    </header>
  );
}
