"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ChevronRight, Search, Star, ShoppingBag, Calendar, Gift, PartyPopper, Shapes, Rocket } from "lucide-react";

export default function Home() {
  return (
    <div className="pb-20 font-sans">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center bg-gray-900 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=1600')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-0" />

        <div className="relative z-10 container mx-auto px-4 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary text-white px-4 py-1.5 rounded-full text-sm font-bold mb-6 shadow-lg">
              <Star className="w-4 h-4 fill-white" /> #1 Marketplace for Kids
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 tracking-wide drop-shadow-md">
              Joy Delivered <br /> to Your Doorstep!
            </h1>

            {/* Search Bar */}
            <div className="bg-white p-2 rounded-2xl shadow-2xl max-w-xl mx-auto flex items-center gap-2">
              <Search className="ml-3 w-6 h-6 text-gray-400" />
              <input
                type="text"
                placeholder="What are you looking for?"
                className="flex-1 p-3 outline-none text-lg text-gray-700 placeholder:text-gray-400"
              />
              <Button size="lg" className="rounded-xl px-8 font-bold text-lg">
                Search
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Circles */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-display font-bold text-gray-800">Browse Categories</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {[
            { name: 'Toys', icon: <Rocket className="w-8 h-8" />, color: 'bg-blue-100 text-blue-600' },
            { name: 'Party', icon: <PartyPopper className="w-8 h-8" />, color: 'bg-pink-100 text-pink-600' },
            { name: 'Gifts', icon: <Gift className="w-8 h-8" />, color: 'bg-purple-100 text-purple-600' },
            { name: 'Activities', icon: <Shapes className="w-8 h-8" />, color: 'bg-yellow-100 text-yellow-600' },
            { name: 'Services', icon: <Calendar className="w-8 h-8" />, color: 'bg-green-100 text-green-600' },
          ].map((cat) => (
            <Link href={`/shop?category=${cat.name.toLowerCase()}`} key={cat.name} className="group flex flex-col items-center gap-3">
              <div className={`w-24 h-24 rounded-full flex items-center justify-center ${cat.color} group-hover:scale-110 transition-transform shadow-sm duration-300`}>
                {cat.icon}
              </div>
              <span className="font-bold text-gray-700 group-hover:text-primary transition-colors">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10 px-2">
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-800">New Arrivals</h2>
              <p className="text-gray-500 mt-1">Fresh picks just for you</p>
            </div>
            <Link href="/shop" className="text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* These items mimic the server components - ideally we fetch real data */}
            {[
              { id: '1', title: 'LEGO Classic Set', vendor: { name: 'ToyJoy' }, price: 12.500, images: ['https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?auto=format&fit=crop&q=80&w=600'] },
              { id: '2', title: 'Barbie Dreamhouse', vendor: { name: 'ToyJoy' }, price: 45.000, images: ['https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=600'] },
              { id: '3', title: 'Party Hats Pack', vendor: { name: 'PartyPoppers' }, price: 1.250, images: ['https://images.unsplash.com/photo-1530103862676-de3c9a59af38?auto=format&fit=crop&q=80&w=600'] },
              { id: '4', title: 'Paper Plates', vendor: { name: 'PartyPoppers' }, price: 3.000, images: ['https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=600'] },
            ].map((p) => (
              <Link href={`/products/${p.id}`} key={p.id} className="group block h-full">
                <div className="bg-white rounded-2xl overflow-hidden border border-transparent hover:border-primary transition-all duration-300 hover:shadow-lg h-full flex flex-col relative">
                  <div className="aspect-[4/5] relative bg-white">
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${p.images[0]})` }} />
                    <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-sm text-gray-400 hover:text-red-500 transition-colors">
                      <Star className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-800 line-clamp-1 mb-1 group-hover:text-primary transition-colors">{p.title}</h3>
                    <p className="text-xs text-gray-500 mb-2">{p.vendor.name}</p>
                    <span className="font-black text-lg text-primary">{p.price.toFixed(3)} KWD</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <section className="container mx-auto px-4 py-10">
        <div className="bg-secondary rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between shadow-xl">
          <div className="absolute inset-0 bg-secondary opacity-90" />
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

          <div className="relative z-10 text-white max-w-lg text-center md:text-left">
            <h2 className="text-4xl font-display font-bold mb-4">Start Selling on Balloonat!</h2>
            <p className="text-white/90 mb-6 text-lg">Join hundreds of vendors and reach thousands of joyful customers in Kuwait.</p>
            <Button size="lg" className="bg-white text-secondary hover:bg-gray-100 font-bold px-8 rounded-xl shadow-lg border-0">
              Join Now
            </Button>
          </div>

          <div className="relative z-10 mt-8 md:mt-0">
            <div className="w-64 h-64 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-4 border-white/30 p-2">
              <ShoppingBag className="w-32 h-32 text-white" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
