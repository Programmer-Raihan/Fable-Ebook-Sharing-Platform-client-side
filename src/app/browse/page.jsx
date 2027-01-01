
import Link from "next/link";
import EbookCard from "@/components/EbookCard";
import { getEbooks } from "@/lib/api/ebooks";

export default async function Browse({ searchParams }) {
  const params = await searchParams;
  const selectedGenre = params?.genre || "";
  const allBooks = await getEbooks();

  if (!allBooks) return <p>Failed to load ebooks.</p>;

  const books = selectedGenre
    ? allBooks.filter(
        (book) =>
          book.genre?.toLowerCase() === selectedGenre.toLowerCase()
      )
    : allBooks;

  return (
    <main>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            {selectedGenre ? `${selectedGenre} Ebooks` : "Browse Ebooks"}
          </h1>
          <p className="mt-2 text-sm text-default-500">
            {books.length} ebooks found
          </p>
        </div>

        {selectedGenre && (
          <Link href="/browse" className="text-sm text-indigo-600">
            Clear Filter
          </Link>
        )}
      </div>

      {books.length === 0 ? (
        <p>No ebooks found.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {books.map((book, i) => (
            <EbookCard key={book._id} book={book} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}
