"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@heroui/react";

export default function Hero() {
  const router = useRouter();

  return (
    <section className="rounded-3xl bg-indigo-800 px-6 py-16 text-white md:px-12">
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="max-w-xl font-serif text-4xl font-bold md:text-5xl"
      >
        Discover &amp; Read Original Ebooks
      </motion.h1>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
        className="mt-8 inline-block"
      >
        <Button size="lg" variant="secondary" onPress={() => router.push("/browse")}>
          Browse Ebooks
        </Button>
      </motion.div>
    </section>
  );
}