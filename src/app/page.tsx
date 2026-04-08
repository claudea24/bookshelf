import Image from "next/image";
import { createClient } from "@supabase/supabase-js";

function createPublicSupabaseClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
}

export default async function Home() {
  const supabase = createPublicSupabaseClient();
  const { data: books, error } = await supabase.rpc("get_class_bookshelf");

  return (
    <div className="min-h-full">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 to-background dark:from-amber-950/20 dark:to-background">
        <div className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
            Class Bookshelf
          </h1>
          <p className="mt-4 text-lg text-stone-500 dark:text-stone-400 max-w-xl mx-auto">
            A shared collection of books loved by everyone in the class.
            Discover your next great read.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <a
              href="/search"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 shadow-lg shadow-stone-900/10 transition-all hover:shadow-xl dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-stone-200 dark:shadow-stone-50/5"
            >
              Browse Books
            </a>
            <a
              href="/my-books"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-stone-300 text-stone-700 text-sm font-semibold hover:bg-stone-100 transition-colors dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
            >
              My Collection
            </a>
          </div>
        </div>
      </section>

      {/* Book Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-baseline justify-between mb-10">
          <div>
            <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-50">
              Recently Added
            </h2>
            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
              {books?.length ?? 0} books in the collection
            </p>
          </div>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-4 mb-6 dark:bg-red-950/20 dark:border-red-900">
            <p className="text-red-700 text-sm dark:text-red-400">
              {error.message}
            </p>
          </div>
        )}

        {books && books.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📚</div>
            <p className="text-stone-500 dark:text-stone-400 text-lg">
              The bookshelf is empty.
            </p>
            <p className="text-stone-400 dark:text-stone-500 mt-1">
              Be the first to{" "}
              <a
                href="/search"
                className="text-amber-600 hover:underline dark:text-amber-400"
              >
                add a book
              </a>
              !
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {books?.map((book: any) => (
            <div key={book.id} className="group">
              <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                {book.cover_url ? (
                  <Image
                    src={book.cover_url}
                    alt={book.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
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
                {/* Status badge */}
                <div className="absolute top-2 right-2">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold backdrop-blur-sm ${
                      book.status === "finished"
                        ? "bg-green-500/90 text-white"
                        : book.status === "reading"
                          ? "bg-amber-500/90 text-white"
                          : "bg-stone-800/70 text-white"
                    }`}
                  >
                    {book.status === "to_read"
                      ? "To Read"
                      : book.status === "reading"
                        ? "Reading"
                        : "Finished"}
                  </span>
                </div>
              </div>
              <div className="mt-3 px-0.5">
                <h3 className="font-semibold text-sm text-stone-900 dark:text-stone-100 leading-snug line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  {book.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
