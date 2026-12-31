import Link from "next/link";
import Hero from "@/components/Hero";
import EbookCard from "@/components/EbookCard";

const genres = ["Fiction", "Mystery", "Romance", "Sci-Fi", "Fantasy", "Horror"];

async function getFeatured() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/ebooks?limit=6`, { cache: "no-store" });
    return res.ok ? await res.json() : [];
  } catch {
    return [];
  }
}

export default async function Home() {
  const books = await getFeatured();

  return (
    <>
      <Hero />

      <h2 className="mb-4 mt-12 font-serif text-2xl font-bold">Featured Ebooks</h2>
      {books.length === 0 && <p>No ebooks to show right now.</p>}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {books.map((book, i) => <EbookCard key={book._id} book={book} index={i} />)}
      </div>

      <h2 className="mb-4 mt-12 font-serif text-2xl font-bold">Ebook Genres</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {genres.map((g) => (
          <Link key={g} href={`/browse?genre=${g}`} className="rounded-lg border border-indigo-100 bg-white p-6 text-center font-semibold hover:border-indigo-500">
            {g}
          </Link>
        ))}
      </div>
    </>
  );
}