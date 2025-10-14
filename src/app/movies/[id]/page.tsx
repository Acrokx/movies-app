import Image from "next/image"
import Link from "next/link"

interface MovieDetailsProps {
  params: { id: string }
}

export default async function MovieDetails({ params }: MovieDetailsProps) {
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/${params.id}?api_key=${process.env.TMDB_API_KEY}&language=es-ES`,
      { next: { revalidate: 3600 } } // Revalida cada hora
    )

    if (!res.ok) {
      throw new Error("Error al obtener los detalles de la película.")
    }

    const movie = await res.json()

    return (
      <div className="flex flex-col md:flex-row gap-8 p-6">
        {/* Imagen del póster */}
        {movie.poster_path ? (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            width={350}
            height={500}
            className="rounded-xl shadow-lg"
            priority
          />
        ) : (
          <div className="w-[350px] h-[500px] bg-gray-800 flex items-center justify-center rounded-xl">
            <span className="text-gray-500 text-sm">Sin imagen disponible</span>
          </div>
        )}

        {/* Detalles */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4 text-yellow-400">{movie.title}</h1>

          {movie.tagline && (
            <p className="italic text-gray-400 mb-2">&quot;{movie.tagline}&quot;</p>
          )}

          <p className="text-gray-300 mb-4 leading-relaxed">{movie.overview || "Sin descripción disponible."}</p>

          <p className="text-gray-400 mb-1">📅 <span className="font-semibold">Fecha de estreno:</span> {movie.release_date}</p>
          <p className="text-gray-400 mb-1">⭐ <span className="font-semibold">Calificación:</span> {movie.vote_average?.toFixed(1)}</p>
          <p className="text-gray-400 mb-6">🎭 <span className="font-semibold">Géneros:</span> {movie.genres?.map((g: any) => g.name).join(", ") || "No especificado"}</p>

          <Link
            href="/movies"
            className="inline-block bg-yellow-400 text-gray-900 font-bold px-6 py-2 rounded-lg hover:bg-yellow-300 transition"
          >
            ⬅ Volver a películas
          </Link>
        </div>
      </div>
    )
  } catch (error) {
    console.error("Error cargando detalles:", error)
    return (
      <div className="text-center p-10">
        <h1 className="text-3xl font-bold text-red-500 mb-4">❌ Error al cargar la película</h1>
        <p className="text-gray-400 mb-6">No se pudo obtener la información solicitada.</p>
        <Link
          href="/movies"
          className="bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded-lg hover:bg-yellow-300 transition"
        >
          🔙 Volver a películas
        </Link>
      </div>
    )
  }
}
