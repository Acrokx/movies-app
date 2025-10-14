"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"

export default function Navbar() {
  const [query, setQuery] = useState("")
  const router = useRouter()
  const pathname = usePathname()

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!query.trim()) return

    // Redirige según la ruta actual
    if (pathname.startsWith("/series")) {
      router.push(`/series?search=${query}`)
    } else {
      router.push(`/movies?search=${query}`)
    }
    setQuery("")
  }

  return (
    <nav className="bg-gray-900 p-4 flex flex-col md:flex-row justify-between items-center shadow-lg gap-3 md:gap-0">
      {/* Logo */}
      <Link href="/" className="text-2xl font-bold text-yellow-400">
        🎬 MoviesApp
      </Link>

      {/* Enlaces */}
      <div className="space-x-6">
        <Link href="/movies" className="hover:text-yellow-400 transition">Películas</Link>
        <Link href="/series" className="hover:text-yellow-400 transition">Series</Link>
      </div>

      {/* Filtro / Buscador */}
      <form onSubmit={handleSearch} className="flex items-center bg-gray-800 rounded-lg overflow-hidden w-full md:w-auto">
        <input
          type="text"
          placeholder="Buscar..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="bg-transparent px-3 py-1 focus:outline-none text-white w-full md:w-48"
        />
        <button
          type="submit"
          className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold px-3 py-1"
        >
          Buscar
        </button>
      </form>
    </nav>
  )
}
