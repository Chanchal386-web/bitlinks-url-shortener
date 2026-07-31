import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-purple-100 min-h-screen">
      <section className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto px-6 py-16 items-center">

        <div className="flex flex-col gap-5">
          <h1 className="text-5xl font-bold">
            The best URL shortener in the Market
          </h1>

          <p className="text-gray-700 text-lg">
            We are the most straightforward URL Shortener in the world.
            Create short links easily and manage them from your dashboard.
          </p>

          <div className="flex gap-4">
            <Link href="/shorten">
              <button className="bg-purple-600 hover:bg-purple-700 rounded-lg shadow-lg px-6 py-3 font-bold text-white">
                Try Now
              </button>
            </Link>

            <Link href="/github">
              <button className="bg-purple-600 hover:bg-purple-700 rounded-lg shadow-lg px-6 py-3 font-bold text-white">
                GitHub
              </button>
            </Link>
          </div>
        </div>


        <div className="relative h-[350px]">
          <Image
            className="rounded-lg"
            alt="URL Shortener illustration"
            src="/vector.jpg"
            fill
            priority
          />
        </div>

      </section>
            


      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold text-center mb-8">
          Why Choose BitLinks?
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-2">
              🚀 Fast URL Shortening
            </h3>
            <p className="text-gray-600">
              Create short links instantly and share them anywhere easily.
            </p>
          </div>


          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-2">
              📊 Click Analytics
            </h3>
            <p className="text-gray-600">
              Track clicks on your shortened URLs easily.
            </p>
          </div>


          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-2">
              🔗 Manage Links
            </h3>
            <p className="text-gray-600">
              Edit, delete and manage all your links from one place.
            </p>
          </div>

        </div>
      </section>
     
<section className="bg-purple-700 text-white mt-10 py-8">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <h2 className="text-2xl font-bold mb-3">
      BitLinks
    </h2>

    <p className="mb-4">
      Simple, fast and secure URL shortener.
    </p>

    <div className="flex justify-center gap-5">
      <Link href="/">
        Home
      </Link>

      <Link href="/about">
        About
      </Link>

      <Link href="/contact">
        Contact
      </Link>
    </div>

    <p className="mt-5 text-sm">
      © 2026 BitLinks. All rights reserved.
    </p>

  </div>
</section>
    </main>
  );
}
