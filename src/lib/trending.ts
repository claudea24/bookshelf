export interface TrendingBook {
  key: string;
  title: string;
  author: string;
  coverUrl: string | null;
  firstPublishYear: number | null;
  description: string | null;
}

export async function getTrendingBooks(): Promise<TrendingBook[]> {
  const res = await fetch(
    "https://openlibrary.org/trending/daily.json?limit=12",
    { next: { revalidate: 3600 } }
  );
  const data = await res.json();

  const works: TrendingBook[] = data.works.map((work: any) => ({
    key: work.key,
    title: work.title,
    author: work.author_name?.[0] ?? "Unknown",
    coverUrl: work.cover_i
      ? `https://covers.openlibrary.org/b/id/${work.cover_i}-M.jpg`
      : null,
    firstPublishYear: work.first_publish_year ?? null,
    description: null,
  }));

  // Fetch descriptions in parallel (top 12)
  const withDescriptions = await Promise.all(
    works.map(async (book) => {
      try {
        const res = await fetch(`https://openlibrary.org${book.key}.json`, {
          next: { revalidate: 86400 },
        });
        const data = await res.json();
        const desc = data.description;
        book.description =
          typeof desc === "string"
            ? desc
            : typeof desc?.value === "string"
              ? desc.value
              : null;
      } catch {
        // leave description null
      }
      return book;
    })
  );

  return withDescriptions;
}
