"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
      className="rounded-2xl bg-indigo-800 px-6 py-16 text-white md:px-12">
      <h1 className="max-w-xl font-serif text-4xl font-bold md:text-5xl">Discover &amp; Read Original Ebooks</h1>
      <Link href="/browse" className="mt-8 inline-block rounded-md bg-amber-300 px-6 py-3 font-semibold text-[#1d2142]">
        Browse Ebooks
      </Link>
    </motion.section>
  );
}