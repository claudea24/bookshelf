import Image from "next/image";
import Form from "next/form";
import { auth } from "@clerk/nextjs/server";
import { SaveButton } from "./save-button";

interface SearchResult {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
  first_publish_year?: number;
}

async function searchBooks(query: string): Promise<SearchResult[]> {
  const res = await fetch(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=12`
  );
  const data = await res.json();
  return data.docs ?? [];
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const [books, { userId }] = await Promise.all([
    q ? searchBooks(q) : Promise.resolve([]),
    auth(),
  ]);

  return (
    <div className="min-h-full">
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-16">
        <h1 className="text-3xl font-bold text-stone-900 dark:text-stone-50">
          Search Books
        </h1>
        <p className="mt-2 text-stone-500 dark:text-stone-400">
          Find books from the Open Library collection
        </p>

        <Form action="/search" className="mt-8 flex gap-3 max-w-2xl">
          <input
            name="q"
            defaultValue={q ?? ""}
            placeholder="Search by title, author, or keyword..."
            className="flex-1 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-shadow dark:bg-stone-900 dark:border-stone-700 dark:text-stone-50 dark:focus:ring-amber-400/30 dark:focus:border-amber-400"
          />
          <button
            type="submit"
            className="rounded-xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white hover:bg-stone-800 shadow-sm transition-colors dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-stone-200"
          >
            Search
          </button>
        </Form>

        {q && books.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-stone-500 dark:text-stone-400">
              No results found for &ldquo;{q}&rdquo;
            </p>
          </div>
        )}

        {!q && (
          <div className="text-center py-20">
            <div className="text-5xl mb-3">📚</div>
            <p className="text-stone-500 dark:text-stone-400">
              Start typing to discover books
            </p>
          </div>
        )}

        {books.length > 0 && (
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {books.map((book) => {
              const coverUrl = book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : "";
              const author = book.author_name?.[0] ?? "Unknown";

              return (
                <div key={book.key} className="group">
                  <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                    {book.cover_i ? (
                      <Image
                        src={coverUrl}
                        alt={book.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                        unoptimized
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-stone-200 to-stone-300 dark:from-stone-700 dark:to-stone-800 flex flex-col items-center justify-center p-4">
                        <span className="text-3xl mb-2">📖</span>
                        <span className="text-xs text-center font-medium text-stone-500 dark:text-stone-400 line-clamp-3">
                          {book.title}
                        </span>
                      </div>
                    )}
                    {book.first_publish_year && (
                      <div className="absolute top-2 left-2">
                        <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-stone-800/70 text-white backdrop-blur-sm">
                          {book.first_publish_year}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="mt-3 px-0.5">
                    <h2 className="font-semibold text-sm text-stone-900 dark:text-stone-100 leading-snug line-clamp-2">
                      {book.title}
                    </h2>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                      {author}
                    </p>
                    <div className="mt-2.5">
                      <SaveButton
                        title={book.title}
                        author={author}
                        coverUrl={coverUrl}
                        openlibraryKey={book.key}
                        signedIn={!!userId}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
