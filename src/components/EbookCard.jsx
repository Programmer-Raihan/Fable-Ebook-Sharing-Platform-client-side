
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { Card, Chip, Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

export default function EbookCard({ book, index = 0, variant = "browse" }) {
  const [imageError, setImageError] = useState(false);
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const home = variant === "home";

  function handleViewDetails() {
    const url = `/browse/${book._id}`;

    router.push(
      session ? url : `/login?redirect=${encodeURIComponent(url)}`
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.3) }}
      whileHover={{ y: -4 }}
      className="h-full"
    >
      <Card className="h-full overflow-hidden">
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

        <Card.Header>
          <Card.Title className="line-clamp-1">{book.title}</Card.Title>
          <Card.Description>By {book.writerName}</Card.Description>
        </Card.Header>

        {!home && (
          <div className="px-3">
            <p className="line-clamp-2 text-sm text-default-500">
              {book.description}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between px-3 pt-3">
          <Chip size="sm" color="secondary" variant="flat">
            {book.genre || "Uncategorized"}
          </Chip>
          <span className="font-bold">${book.price}</span>
        </div>

        {!home && (
          <p className="px-3 pt-3 text-xs text-default-500">
            Sales: {book.sales ?? 0}
          </p>
        )}

        <Card.Footer>
          <Button
            onPress={handleViewDetails}
            isDisabled={isPending}
            className="w-full bg-indigo-600 font-semibold text-white"
          >
            {home ? "View Book" : "View Details"}
          </Button>
        </Card.Footer>
      </Card>
    </motion.div>
  );
}
