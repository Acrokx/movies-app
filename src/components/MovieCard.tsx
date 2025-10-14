import Image from "next/image"
import Link from "next/link"

interface MovieCardProps {
  id: number
  title: string
  poster_path: string
}

export default function MovieCard({ id, title, poster_path }: MovieCardProps) {
  return (
    <Link href={`/movies/${id}`} className="bg-gray-900 p-4 rounded-xl hover:scale-105 transition">
      <Image
        src={`https://image.tmdb.org/t/p/w500${poster_path}`}
        alt={title}
        width={300}
        height={450}
        className="rounded-lg"
      />
      <h2 className="mt-2 text-center font-semibold">{title}</h2>
    </Link>
  )
}
