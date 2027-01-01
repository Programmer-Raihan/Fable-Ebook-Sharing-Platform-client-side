
import Link from "next/link";
import EbookCard from "@/components/EbookCard";
import { getEbooks } from "@/lib/api/ebooks";

export default async function Browse({ searchParams }) {
  const params = await searchParams;
  const selectedGenre = params?.genre || "";

  const allBooks = await getEbooks();

  if (!allBooks) {
    return <p>Failed to load ebooks.</p>;
  }

  const books = selectedGenre
    ? allBooks.filter(
        (book) =>
          book.genre?.toLowerCase() === selectedGenre.toLowerCase()
      )
    : allBooks;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">
            {selectedGenre ? `${selectedGenre} Ebooks` : "Browse Ebooks"}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            {books.length} ebooks found
          </p>
        </div>

        {selectedGenre && (
          <Link
            href="/browse"
            className="rounded-lg border px-4 py-2 text-sm font-semibold transition hover:border-indigo-500 hover:text-indigo-600"
          >
            Clear Filter
          </Link>
        )}
      </div>

      {books.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center">
          <h2 className="text-lg font-semibold">
            No ebooks found
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            There are no books available in this genre right now.
          </p>
          <Link
            href="/browse"
            className="mt-4 inline-block font-semibold text-indigo-600"
          >
            Browse All Ebooks
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {books.map((book, i) => (
            <EbookCard
              key={book._id}
              book={book}
              index={i}
            />
          ))}
        </div>
      )}
    </>
  );
}
