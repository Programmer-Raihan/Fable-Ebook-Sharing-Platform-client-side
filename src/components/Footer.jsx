"use client";
import Link from "next/link";
import { Button, Input } from "@heroui/react";

export default function Footer() {
  return (
    <footer className="bg-[#1d2142] px-4 py-8 text-sm text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-4">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy Policy</Link>
        </div>
        <div className="flex gap-4">
          <a href="#">Facebook</a><a href="#">X</a><a href="#">Instagram</a>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
          <Input type="email" placeholder="Your email" aria-label="Newsletter email" required />
          <Button type="submit" variant="secondary">Subscribe</Button>
        </form>
      </div>
      <p className="mt-6 text-center">© {new Date().getFullYear()} Fable</p>
    </footer>
  );
}