"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

const links = [["/", "Home"], ["/browse", "Browse Ebooks"], ["/dashboard", "Dashboard"]];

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
    <header className="bg-[#1d2142] text-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between p-4">
        <Link href="/" className="font-serif text-2xl font-bold">Fable</Link>
        <Button isIconOnly variant="secondary" className="md:hidden" aria-label="Menu" onPress={() => setOpen(!open)}>☰</Button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:items-center md:pt-0`}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className={path === href ? "font-semibold text-amber-300" : "hover:text-amber-200"}>
              {label}
            </Link>
          ))}
          <Button size="sm" variant="secondary" onPress={handleAuth}>{session ? "Logout" : "Login"}</Button>
        </div>
      </nav>
    </header>
  );
}