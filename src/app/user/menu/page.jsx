'use client'
import Link from 'next/link'
import Image from 'next/image'

export default function Menu() {
  // Sample food data
  const categories = [
    {
      name: "Fast Food",
      items: [
        { name: "Cheeseburger", price: "$3", image: "/food.png" },
        { name: "Chicken Burger", price: "$3.5", image: "/food.png" },
        { name: "Bacon Burger", price: "$4", image: "/food.png" },
        { name: "Hotdog", price: "$2.5", image: "/food.png" },
        { name: "French Fries", price: "$2", image: "/food.png" },
        { name: "Onion Rings", price: "$2.5", image: "/food.png" },
        { name: "Fried Chicken", price: "$3", image: "/food.png" },
        { name: "Chicken Nuggets", price: "$3", image: "/food.png" },
        { name: "Fish Fillet", price: "$3.5", image: "/food.png" },
        { name: "Pizza Slice", price: "$2.5", image: "/food.png" }
      ]
    },
    {
      name: "Main Dishes",
      items: [
        { name: "Beef Steak", price: "$8", image: "/beef steak.png" },
        { name: "Pork Chop", price: "$7", image: "/food.png" },
        { name: "Grilled Salmon", price: "$9", image: "/food.png" },
        { name: "Chicken Adobo", price: "$6", image: "/food.png" },
        { name: "Beef Curry", price: "$7.5", image: "/food.png" },
        { name: "Pork Sinigang", price: "$7", image: "/food.png" },
        { name: "Chicken Curry", price: "$6.5", image: "/food.png" },
        { name: "Beef Bulgogi", price: "$8", image: "/food.png" },
        { name: "Fried Tilapia", price: "$6", image: "/food.png" },
        { name: "Pork Sisig", price: "$7", image: "/food.png" }
      ]
    },
    {
      name: "Drinks",
      items: [
        { name: "Red Horse Beer", price: "$2.5", image: "/redhorse.png" },
        { name: "Pineapple Juice", price: "$2", image: "/pineapplejuice.png" },
        { name: "Mango Shake", price: "$3", image: "/food.png" },
        { name: "Iced Tea", price: "$1.5", image: "/food.png" },
        { name: "Lemonade", price: "$2", image: "/food.png" },
        { name: "Coke", price: "$1.5", image: "/food.png" },
        { name: "Sprite", price: "$1.5", image: "/food.png" },
        { name: "Orange Juice", price: "$2.5", image: "/food.png" },
        { name: "Coffee", price: "$2", image: "/food.png" },
        { name: "Milkshake", price: "$3.5", image: "/food.png" }
      ]
    },
    {
      name: "Desserts",
      items: [
        { name: "Ice Cream", price: "$2.5", image: "/food.png" },
        { name: "Chocolate Cake", price: "$3.5", image: "/food.png" },
        { name: "Cheesecake", price: "$4", image: "/food.png" },
        { name: "Fruit Salad", price: "$3", image: "/food.png" },
        { name: "Leche Flan", price: "$2.5", image: "/food.png" },
        { name: "Halo-Halo", price: "$3.5", image: "/food.png" },
        { name: "Mango Float", price: "$4", image: "/food.png" },
        { name: "Brownies", price: "$3", image: "/food.png" },
        { name: "Donut", price: "$2", image: "/food.png" },
        { name: "Chocolate Chip Cookie", price: "$1.5", image: "/food.png" }
      ]
    }
  ]

  return (
    <div className="py-8 max-w-6xl mx-auto">
      <h1 className="title text-4xl text-center underline mb-8">Our Menu</h1>
      
      {categories.map((category, index) => (
        <div key={index} className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-2 border-black pb-2">{category.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {category.items.map((item, itemIndex) => (
              <div key={itemIndex} className="box border border-black p-4 text-center hover:bg-black hover:text-white transition-colors">
                <div className="h-40 mb-4 relative">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-medium">{item.name}</h3>
                <div className="text-lg mt-2">{item.price}</div>
                <button className="mt-4 bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}