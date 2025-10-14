export default function LoadingMovies() {
  return (
    <div className="flex flex-col items-center justify-center mt-20">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-yellow-400 mb-4"></div>
      <p className="text-gray-400">Cargando películas...</p>
    </div>
  )
}
