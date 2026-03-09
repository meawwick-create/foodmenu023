import Link from "next/dist/client/link";
import Image from "next/image";

export default function Home() {
  return (
     <main className="flex flex-col">

      {/* HERO SECTION */}
      <section className="bg-black text-white h-[80vh] flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-5xl font-bold mb-6">
          Premium Steak Delivered to Your Door
        </h1>

        <p className="text-lg mb-6 max-w-xl">
          Discover the finest cuts of beef from top-rated farms.
          Quality you can taste. Luxury you deserve.
        </p>

        <Link
          href="/menu"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl text-lg"
        >
          Order Now
        </Link>
      </section>

      {/* FEATURED SECTION */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 border rounded-xl">
            <h3 className="text-xl font-semibold mb-2">
              🥩 Premium Quality
            </h3>
            <p>
              Only the highest grade beef carefully selected
              from trusted suppliers.
            </p>
          </div>

          <div className="p-6 border rounded-xl">
            <h3 className="text-xl font-semibold mb-2">
              🚚 Fast Delivery
            </h3>
            <p>
              Fresh and chilled packaging delivered straight
              to your home.
            </p>
          </div>

          <div className="p-6 border rounded-xl">
            <h3 className="text-xl font-semibold mb-2">
              ⭐ Trusted by Thousands
            </h3>
            <p>
              Loved by steak enthusiasts nationwide.
            </p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-gray-100 py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Ready to Experience Premium Taste?
        </h2>

        <Link
          href="/menu"
          className="bg-black text-white px-8 py-3 rounded-2xl"
        >
          Browse Menu
        </Link>
      </section>

    </main>
  );  

}
