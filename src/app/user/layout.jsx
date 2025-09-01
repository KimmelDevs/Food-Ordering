'use client'
import { Inter } from 'next/font/google'
import Head from 'next/head'
import Link from 'next/link'
import { Search, ShoppingCart, User, Menu, Mail, Clock, MapPin, Phone } from 'lucide-react'

const inter = Inter({ subsets: ['latin'] })

export default function UserLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        <link rel="stylesheet" href="https://unpkg.com/swiper@8/swiper-bundle.min.css" />
      </Head>
      <body className={inter.className}>
        <header className="header sticky top-0 left-0 right-0 z-50 border-b border-black bg-white">
          <section className="flex items-center justify-between p-4 max-w-6xl mx-auto relative">
            <Link href="/user" className="logo text-2xl font-bold">Canteen 😋</Link>

            <nav className="navbar hidden md:block">
              <div className="flex space-x-4">
                <Link href="/user" className="text-lg hover:text-yellow-400">Home</Link>
                <Link href="/user/about" className="text-lg hover:text-yellow-400">About</Link>
                <Link href="/user/menu" className="text-lg hover:text-yellow-400">Menu</Link>
                <Link href="/user/orders" className="text-lg hover:text-yellow-400">Orders</Link>
                <Link href="/user/contact" className="text-lg hover:text-yellow-400">Contact</Link>
              </div>
            </nav>

            <div className="icons flex items-center space-x-4">
              <Link href="/user/search" className="text-xl hover:text-yellow-400">
                <Search className="w-5 h-5" />
              </Link>
              <Link href="/user/cart" className="text-xl hover:text-yellow-400 relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
              </Link>
              <Link href="/user/profile" className="text-xl hover:text-yellow-400">
                <User className="w-5 h-5" />
              </Link>
              <button className="text-xl hover:text-yellow-400 md:hidden">
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </section>
        </header>

        <main className="min-h-screen">
          {children}
        </main>

        <footer className="footer bg-gray-100 py-8">
          <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 p-4">
            <div className="box text-center border border-black p-4">
              <Mail className="mx-auto h-10 w-10 mb-2" />
              <h3 className="text-xl font-bold mb-2">Our Email</h3>
              <a href="mailto:jelousolitarios@gmail.com" className="block hover:text-yellow-400">jelousolitarios@gmail.com</a>
              <a href="mailto:solitariosJe@gmail.com" className="block hover:text-yellow-400">solitariosJe@gmail.com</a>
            </div>

            <div className="box text-center border border-black p-4">
              <Clock className="mx-auto h-10 w-10 mb-2" />
              <h3 className="text-xl font-bold mb-2">Opening Hours</h3>
              <p>6:00am to 6:30pm</p>
            </div>

            <div className="box text-center border border-black p-4">
              <MapPin className="mx-auto h-10 w-10 mb-2" />
              <h3 className="text-xl font-bold mb-2">Our Address</h3>
              <a href="https://www.google.com/maps" className="hover:text-yellow-400">Naga, Calabyog City, Samar, Philippines</a>
            </div>

            <div className="box text-center border border-black p-4">
              <Phone className="mx-auto h-10 w-10 mb-2" />
              <h3 className="text-xl font-bold mb-2">Our Number</h3>
              <a href="tel:1234567890" className="block hover:text-yellow-400">09161587091</a>
              <a href="tel:1112223333" className="block hover:text-yellow-400">09926264722</a>
            </div>
          </section>
        </footer>
      </body>
    </html>
  )
}