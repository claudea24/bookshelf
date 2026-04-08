import Image from "next/image";
import { createClerkSupabaseClient } from "@/lib/supabase";
import { addBook, deleteBook } from "../actions";

export default async function MyBooksPage() {
  const supabase = await createClerkSupabaseClient();
  const { data: books, error } = await supabase
    .from("books")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-full">
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-16">
        <div className="flex items-start justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-stone-900 dark:text-stone-50">
              My Books
            </h1>
            <p className="mt-2 text-stone-500 dark:text-stone-400">
              Your personal collection &middot; {books?.length ?? 0} books
            </p>
          </div>
          <a
            href="/search"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 shadow-sm transition-colors dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-stone-200"
          >
            + Find Books
          </a>
        </div>

        {/* Quick Add Form */}
        <form
          action={addBook}
          className="mb-10 rounded-xl border border-stone-200 bg-white p-5 shadow-sm dark:bg-stone-900 dark:border-stone-800"
        >
          <p className="text-sm font-semibold text-stone-700 dark:text-stone-300 mb-3">
            Quick Add
          </p>
          <div className="flex flex-wrap gap-3">
            <input
              name="title"
              placeholder="Book title"
              required
              className="flex-1 min-w-[160px] rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 dark:bg-stone-800 dark:border-stone-700 dark:text-stone-50"
            />
            <input
              name="author"
              placeholder="Author"
              required
              className="flex-1 min-w-[160px] rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 dark:bg-stone-800 dark:border-stone-700 dark:text-stone-50"
            />
            <select
              name="status"
              className="rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 dark:bg-stone-800 dark:border-stone-700 dark:text-stone-50"
            >
              <option value="to_read">To Read</option>
              <option value="reading">Reading</option>
              <option value="finished">Finished</option>
            </select>
            <button
              type="submit"
              className="rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 transition-colors"
            >
              Add
            </button>
          </div>
        </form>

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
              Your bookshelf is empty.
            </p>
            <p className="text-stone-400 dark:text-stone-500 mt-1">
              Add a book above or{" "}
              <a
                href="/search"
                className="text-amber-600 hover:underline dark:text-amber-400"
              >
                search for one
              </a>
              !
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {books?.map((book) => (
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
                {/* Remove overlay on hover */}
                <form
                  action={deleteBook}
                  className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <input type="hidden" name="id" value={book.id} />
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-full bg-red-500 text-white text-xs font-semibold hover:bg-red-600 shadow-lg transition-colors"
                  >
                    Remove
                  </button>
                </form>
              </div>
              <div className="mt-3 px-0.5">
                <h2 className="font-semibold text-sm text-stone-900 dark:text-stone-100 leading-snug line-clamp-2">
                  {book.title}
                </h2>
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
