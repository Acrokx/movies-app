"use client"

export default function ErrorPage({ error }: { error: Error }) {
  return (
    <section className="text-center mt-20">
      <h1 className="text-3xl font-bold text-red-500 mb-4">❌ Error al cargar películas</h1>
      <p className="text-gray-400">{error.message}</p>
    </section>
  )
}
