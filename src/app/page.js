
import Link from "next/link";
import Hero from "@/components/Hero";
import EbookCard from "@/components/EbookCard";
import topWriters from "@/data/topWriters.json";
import { getEbooks } from "@/lib/api/ebooks";
import Motion from "@/components/Motion";

const genres = ["Fiction", "Mystery", "Romance", "Sci-Fi", "Fantasy", "Horror"];

export default async function Home() {
  const books = await getEbooks("limit=6");

  return (
    <>
      <Motion>

        <Hero />
      </Motion>


      {/* featured ebooks */}
      <Motion>
        <section>

          <h2 className="mb-4 mt-12 font-serif text-2xl font-bold">
            Featured Ebooks
          </h2>

          {!books || books.length === 0 ? (
            <p>No ebooks to show right now.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {books.slice(0, 6).map((book, i) => (
                <EbookCard
                  key={book._id}
                  book={book}
                  index={i}
                  variant="home"
                />
              ))}
            </div>
          )}
        </section>
      </Motion>

      <Motion>
        <section>

          <h2 className="mb-4 mt-12 font-serif text-2xl font-bold">
            Top Writers
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {topWriters.map((writer) => (
              <div
                key={writer.id}
                className="flex items-center gap-4 rounded-xl border p-5"
              >
                <img
                  src={writer.avatar}
                  alt={writer.name}
                  className="h-16 w-16 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-semibold">{writer.name}</h3>
                  <p className="text-sm text-gray-500">
                    {writer.totalSales.toLocaleString()} sales
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Motion>


      <Motion>
        <section>

          <h2 className="mb-4 mt-12 font-serif text-2xl font-bold">
            Ebook Genres
          </h2>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {genres.map((g) => (
              <Link
                key={g}
                href={`/browse?genre=${g}`}
                className="rounded-lg border border-indigo-100 bg-white p-6 text-center font-semibold hover:border-indigo-500"
              >
                {g}
              </Link>
            ))}
          </div>
        </section>
      </Motion>
    </>
  );
}
