import Link from "next/link"
import MovieCard from "@/components/MovieCard"

export default async function MoviesPage() {
  try {
    // Llamada a la API de TMDB
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.TMDB_API_KEY}`,
      { next: { revalidate: 3600 } } // Revalida cada hora
    )

    if (!res.ok) {
      throw new Error(`Error HTTP: ${res.status}`)
    }

    const data = await res.json()
    const movies = data?.results || []

    return (
      <section className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-yellow-400">
            🎬 Películas Populares
          </h1>

          {/* Botón para regresar al inicio */}
          <Link
            href="/"
            className="bg-gray-800 text-yellow-400 px-4 py-2 rounded-lg hover:bg-yellow-400 hover:text-gray-900 transition font-semibold"
          >
            ⬅ Volver al inicio
          </Link>
        </div>

        {movies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie: any) => (
              <MovieCard
                key={movie.id}
                id={movie.id}
                title={movie.title}
                poster_path={movie.poster_path}
              />
            ))}
          </div>
        ) : (
          <div className="text-center mt-10">
            <p className="text-gray-400 mb-4">
              No se encontraron películas disponibles.
            </p>
            <Link
              href="/"
              className="bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded-xl shadow-md hover:bg-yellow-300 transition"
            >
              🔙 Regresar al inicio
            </Link>
          </div>
        )}
      </section>
    )
  } catch (error) {
    console.error("Error cargando películas:", error)
    return (
      <section className="p-6 text-center">
        <h1 className="text-3xl font-bold mb-4 text-yellow-400">
          🎬 Películas Populares
        </h1>
        <p className="text-red-500 mb-6">Error al cargar las películas.</p>

        <Link
          href="/"
          className="bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded-xl shadow-md hover:bg-yellow-300 transition"
        >
          🔙 Regresar al inicio
        </Link>
      </section>
    )
  }
}
