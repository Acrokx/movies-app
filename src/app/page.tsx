import Link from "next/link"

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center mt-20">
      <h1 className="text-5xl font-extrabold text-yellow-400 mb-6 drop-shadow-lg">
        🎬 Bienvenido a MoviesApp
      </h1>

      <p className="text-lg text-gray-300 max-w-xl mb-10">
        Explora las <span className="text-yellow-400 font-semibold">películas</span> y{" "}
        <span className="text-yellow-400 font-semibold">series</span> más populares del momento.
        ¡Descubre tu próxima historia favorita!
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        <Link
          href="/movies"
          className="bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded-xl shadow-md hover:bg-yellow-300 transition"
        >
          🎥 Ver Películas
        </Link>

        <Link
          href="/series"
          className="bg-blue-500 text-white font-bold px-6 py-3 rounded-xl shadow-md hover:bg-blue-400 transition"
        >
          📺 Ver Series
        </Link>
      </div>

      <div className="mt-16 text-gray-500 text-sm">
        <p>Datos obtenidos desde <span className="text-yellow-400">The Movie Database (TMDB)</span> API.</p>
      </div>
    </section>
  )
}
