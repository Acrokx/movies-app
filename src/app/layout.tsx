import "./globals.css"
import { ReactNode } from "react"
import Navbar from "../components/Navbar"

export const metadata = {
  title: "Movies App",
  description: "App de Películas y Series con Next.js",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-950 text-white min-h-screen">
        <Navbar />
        <main className="p-8">{children}</main>
      </body>
    </html>
  )
}
