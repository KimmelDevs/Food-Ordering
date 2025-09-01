'use client'
import Link from 'next/link'
import Image from 'next/image';


export default function Home() {
  return (
    <>
    <section className="home py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center">
          <div className="content text-center md:text-left md:w-1/2">
            <span className="text-2xl">order online</span>
            <h3 className="text-5xl my-4">delicious pizza</h3>
            <Link href="/user/menu" className="btn bg-yellow-400 px-6 py-3 inline-block">see menus</Link>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            <Image 
              src="/pizza-2.png" 
              alt="Delicious Pizza" 
              width={500} 
              height={500}
              className="w-full max-w-lg mx-auto"
            />
          </div>
        </div>
      </section>
<section className="category py-8 max-w-6xl mx-auto">
  <h1 className="title text-4xl text-center underline mb-8">food category</h1>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
    <Link href="/user/category" className="box border border-black p-4 text-center hover:bg-black group">
      <img src="/cat-1.png" alt="Fast Food" className="h-40 mx-auto object-contain group-hover:brightness-0 group-hover:invert" />
      <h3 className="mt-4 text-xl group-hover:text-white">fast food</h3>
    </Link>
    <Link href="/user/category" className="box border border-black p-4 text-center hover:bg-black group">
      <img src="/cat-2.png" alt="Main Dishes" className="h-40 mx-auto object-contain group-hover:brightness-0 group-hover:invert" />
      <h3 className="mt-4 text-xl group-hover:text-white">main dishes</h3>
    </Link>
    <Link href="/user/category" className="box border border-black p-4 text-center hover:bg-black group">
      <img src="/cat-3.png" alt="Drinks" className="h-40 mx-auto object-contain group-hover:brightness-0 group-hover:invert" />
      <h3 className="mt-4 text-xl group-hover:text-white">drinks</h3>
    </Link>
    <Link href="/user/category" className="box border border-black p-4 text-center hover:bg-black group">
      <img src="/cat-4.png" alt="Desserts" className="h-40 mx-auto object-contain group-hover:brightness-0 group-hover:invert" />
      <h3 className="mt-4 text-xl group-hover:text-white">desserts</h3>
    </Link>
  </div>
</section>
      <section className="products py-8 max-w-6xl mx-auto">
        <h1 className="title text-4xl text-center underline mb-8">latest dishes</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <form className="box border border-black p-4 relative">
            <Link href="/user/quick_view" className="fas fa-eye absolute top-4 left-4 w-10 h-10 border border-black bg-white flex items-center justify-center hover:bg-black hover:text-white"></Link>
            <button type="submit" name="add_to_cart" className="fas fa-shopping-cart absolute top-4 right-4 w-10 h-10 border border-black bg-white flex items-center justify-center hover:bg-black hover:text-white"></button>
            <img src="/pizza-1.png" alt="Delicious Pizza" className="h-64 w-full object-contain mb-4" />
            <Link href="/user/category" className="cat text-gray-500 hover:text-yellow-400">fast food</Link>
            <div className="name text-2xl my-2">delicious pizza 01</div>
            <div className="flex items-center">
              <div className="price text-2xl mr-auto">$3</div>
              <input type="number" name="qty" className="qty border border-black px-2 w-16" min="1" max="99" defaultValue="1" />
            </div>
          </form>

          <form className="box border border-black p-4 relative">
            <Link href="/user/quick_view" className="fas fa-eye absolute top-4 left-4 w-10 h-10 border border-black bg-white flex items-center justify-center hover:bg-black hover:text-white"></Link>
            <button type="submit" name="add_to_cart" className="fas fa-shopping-cart absolute top-4 right-4 w-10 h-10 border border-black bg-white flex items-center justify-center hover:bg-black hover:text-white"></button>
            <img src="/burger-1.png" alt="Cheesy Hamburger" className="h-64 w-full object-contain mb-4" />
            <Link href="/user/category" className="cat text-gray-500 hover:text-yellow-400">fast food</Link>
            <div className="name text-2xl my-2">cheesy hamburger 01</div>
            <div className="flex items-center">
              <div className="price text-2xl mr-auto">$3</div>
              <input type="number" name="qty" className="qty border border-black px-2 w-16" min="1" max="99" defaultValue="1" />
            </div>
          </form>

          <form className="box border border-black p-4 relative">
            <Link href="/user/quick_view" className="fas fa-eye absolute top-4 left-4 w-10 h-10 border border-black bg-white flex items-center justify-center hover:bg-black hover:text-white"></Link>
            <button type="submit" name="add_to_cart" className="fas fa-shopping-cart absolute top-4 right-4 w-10 h-10 border border-black bg-white flex items-center justify-center hover:bg-black hover:text-white"></button>
            <img src="/drink-1.png" alt="Fresh Drink" className="h-64 w-full object-contain mb-4" />
            <Link href="/user/category" className="cat text-gray-500 hover:text-yellow-400">drinks</Link>
            <div className="name text-2xl my-2">fresh drink 01</div>
            <div className="flex items-center">
              <div className="price text-2xl mr-auto">$3</div>
              <input type="number" name="qty" className="qty border border-black px-2 w-16" min="1" max="99" defaultValue="1" />
            </div>
          </form>
        </div>
        <div className="text-center mt-8">
          <Link href="/user/menu" className="btn bg-yellow-400 px-6 py-3 inline-block">view all</Link>
        </div>
      </section>
    </>
  )
}