
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Chip } from "@heroui/react";
import BookmarkButton from "@/components/BookmarkButton";

async function getBook(id) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/ebooks/${id}`,
      { cache: "no-store" }
    );

    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default async function BookDetails({ params }) {
  const { id } = await params;
  const book = await getBook(id);

  if (!book) notFound();

  const uploadedDate = book.uploadedAt || book.createdAt;

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <Link
        href="/browse"
        className="mb-8 inline-block text-sm text-default-500 hover:text-indigo-600"
      >
        ← Back to Browse
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex justify-center">
          {book.coverImage ? (
            <img
              src={book.coverImage}
              alt={book.title}
              className="max-h-[550px] w-full max-w-md rounded-xl object-cover shadow-lg"
            />
          ) : (
            <div className="flex aspect-[3/4] w-full max-w-md items-center justify-center rounded-xl bg-indigo-700 p-8 text-center text-3xl font-bold text-white">
              {book.title}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <Chip color="secondary" variant="flat" className="mb-4 w-fit">
            {book.genre || "Uncategorized"}
          </Chip>

          <h1 className="text-3xl font-bold md:text-4xl">
            {book.title}
          </h1>

          <p className="mt-3 text-default-500">
            By {book.writerName}
          </p>

          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <Chip color="success" variant="flat">
              {book.status === "published" ? "Published" : book.status}
            </Chip>

            <Chip variant="flat">
              Sales: {book.sales ?? 0}
            </Chip>
          </div>

          {uploadedDate && (
            <p className="mt-4 text-sm text-default-500">
              Uploaded: {new Date(uploadedDate).toLocaleDateString("en-GB")}
            </p>
          )}

          <p className="mt-7 leading-7 text-default-600">
            {book.description}
          </p>

          <div className="mt-8 flex items-center justify-between border-t border-default-200 pt-6">
            <span className="text-3xl font-bold">
              ${book.price}
            </span>

            <div className="flex gap-3">
              <BookmarkButton ebookId={book._id} />

              <Button className="bg-indigo-600 font-semibold text-white">
                Buy Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
