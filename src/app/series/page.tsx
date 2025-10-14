import MovieCard from "@/components/MovieCard"

export default async function SeriesPage() {
  const res = await fetch(`https://api.themoviedb.org/3/tv/popular?api_key=${process.env.TMDB_API_KEY}`)
  const data = await res.json()
  const series = data.results

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6 text-yellow-400">📺 Series Populares</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {series.map((tv: any) => (
          <MovieCard
            key={tv.id}
            id={tv.id}
            title={tv.name}
            poster_path={tv.poster_path}
          />
        ))}
      </div>
    </section>
  )
}
