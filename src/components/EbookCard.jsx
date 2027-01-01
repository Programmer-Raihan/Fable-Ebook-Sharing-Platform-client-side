"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, Chip } from "@heroui/react";

export default function EbookCard({ book, index = 0 }) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.06, 0.3),
        ease: "easeOut",
      }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="h-full"
    >
      <Link href={`/browse/${book._id}`} className="block h-full">
        <Card className="h-full overflow-hidden transition-shadow hover:shadow-md">
          {/* Book Cover */}
          {book.coverImage && !imageError ? (
            <img
              src={book.coverImage}
              alt={book.title}
              onError={() => setImageError(true)}
              className="aspect-[3/4] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[3/4] items-center justify-center bg-indigo-700 p-4 text-center font-semibold text-white">
              {book.title}
            </div>
          )}

          {/* Genre */}
          <div className="px-3 pt-3">
            <Chip size="sm" color="secondary" variant="flat">
              {book.genre || "Uncategorized"}
            </Chip>
          </div>

          {/* Book Information */}
          <Card.Header>
            <Card.Title className="line-clamp-2">
              {book.title}
            </Card.Title>
            <Card.Description>
              {book.writerName}
            </Card.Description>
          </Card.Header>

          {/* Price and View Ebook */}
          <Card.Footer className="justify-between">
            <span className="font-bold">${book.price}</span>
            <span className="text-sm font-semibold text-indigo-600">
              View Ebook →
            </span>
          </Card.Footer>
        </Card>
      </Link>
    </motion.div>
  );
}