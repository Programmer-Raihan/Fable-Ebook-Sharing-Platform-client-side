"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function EbookCard({ book, index = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ delay: index * 0.1 }} whileHover={{ scale: 1.03 }}>
      <Link href={`/ebooks/${book._id}`} className="block overflow-hidden rounded-lg border border-indigo-100 bg-white">
        {book.coverImage ? (
          <img src={book.coverImage} alt={book.title} className="aspect-[3/4] w-full object-cover" />
        ) : (
          <div className="flex aspect-[3/4] items-center justify-center bg-indigo-700 p-3 text-center text-white">{book.title}</div>
        )}
        <div className="p-3">
          <h3 className="font-semibold">{book.title}</h3>
          <p className="text-sm text-slate-600">{book.writerName}</p>
          <p className="font-bold text-indigo-700">${book.price}</p>
        </div>
      </Link>
    </motion.div>
  );
}