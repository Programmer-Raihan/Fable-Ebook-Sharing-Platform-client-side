"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1d2142] px-4 py-8 text-sm text-indigo-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:justify-between">
        <div className="flex gap-4">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy Policy</Link>
        </div>
        <div className="flex gap-4">
          <a href="#">Facebook</a><a href="#">X</a><a href="#">Instagram</a>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
          <input type="email" required placeholder="Your email" className="rounded bg-white px-3 py-2 text-black" />
          <button className="rounded bg-amber-300 px-4 text-[#1d2142]">Subscribe</button>
        </form>
      </div>
      <p className="mt-6 text-center">© {new Date().getFullYear()} Fable</p>
    </footer>
  );
}