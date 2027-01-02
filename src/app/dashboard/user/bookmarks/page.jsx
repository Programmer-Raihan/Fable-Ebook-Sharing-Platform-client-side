
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button, Card } from "@heroui/react";
import { toast } from "react-toastify";

const API = process.env.NEXT_PUBLIC_SERVER_URL;

export default function BookmarksPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getBookmarks() {
    try {
      const res = await fetch(`${API}/api/bookmarks`, {
        credentials: "include",
      });

      if (res.status === 401) {
        window.location.href = "/login?redirect=/dashboard/user/bookmarks";
        return;
      }

      if (!res.ok) throw new Error();

      setBooks(await res.json());
    } catch {
      toast.error("Failed to load bookmarks");
    } finally {
      setLoading(false);
    }
  }

useEffect(() => {
  let active = true;

  async function loadBookmarks() {
    try {
      const res = await fetch(`${API}/api/bookmarks`, {
        credentials: "include",
      });

      if (res.status === 401) {
        window.location.href = "/login?redirect=/dashboard/user/bookmarks";
        return;
      }

      if (!res.ok) throw new Error();

      const data = await res.json();

      if (active) setBooks(data);
    } catch {
      if (active) toast.error("Failed to load bookmarks");
    } finally {
      if (active) setLoading(false);
    }
  }

  loadBookmarks();

  return () => {
    active = false;
  };
}, []);

async function removeBookmark(id) {
  try {
    const res = await fetch(`${API}/api/bookmarks/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to remove bookmark");
    }

    setBooks((prev) => prev.filter((book) => book._id !== id));
    toast.success("Bookmark removed");
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

  if (loading) {
    return <p className="py-20 text-center">Loading bookmarks...</p>;
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Bookmarks</h1>
          <p className="mt-2 text-default-500">
            Your saved ebooks ({books.length})
          </p>
        </div>

        <Button as={Link} href="/browse" variant="bordered">
          Browse Books
        </Button>
      </div>

      {books.length === 0 ? (
        <div className="rounded-xl border border-default-200 py-16 text-center">
          <h2 className="text-xl font-semibold">No bookmarks yet</h2>
          <p className="mt-2 text-default-500">
            Save your favourite ebooks to find them here.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <Card key={book._id} className="border border-default-200 p-4">
              <Link href={`/browse/${book._id}`}>
                {book.coverImage ? (
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="h-64 w-full rounded-lg object-cover"
                  />
                ) : (
                  <div className="flex h-64 items-center justify-center rounded-lg bg-indigo-700 p-5 text-center text-xl font-bold text-white">
                    {book.title}
                  </div>
                )}
              </Link>

              <div className="mt-4">
                <h2 className="font-semibold">{book.title}</h2>
                <p className="mt-1 text-sm text-default-500">
                  By {book.writerName}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold">${book.price}</span>

                  <Button
                    size="sm"
                    color="danger"
                    variant="flat"
                    onPress={() => removeBookmark(book._id)}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}
