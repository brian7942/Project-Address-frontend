interface SearchPageProps {
  // Next.js 15: searchParams is a Promise
  searchParams: Promise<{ q?: string | string[] }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q) ?? "";

  return (
    <section className="mx-auto max-w-screen-xl px-4 py-8">
      <h1 className="text-2xl font-semibold">Search</h1>
      <p className="mt-2 text-gray-600">
        Query: <span className="font-mono">{query}</span>
      </p>
      {/* TODO: 실제 검색 결과를 여기에 렌더링 */}
    </section>
  );
}
