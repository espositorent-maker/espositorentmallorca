export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-900 to-sky-500 text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Esposito Rent Mallorca
          </h1>

          <p className="text-2xl mb-4">
            Scooter Rental in Magaluf • Mallorca
          </p>

          <p className="max-w-3xl mx-auto text-lg mb-10">
            Fast and reliable scooter rental in Magaluf.
            Helmets included, local assistance and the best prices
            for exploring Mallorca.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="https://wa.me/34604245023"
              className="bg-green-500 px-8 py-4 rounded-xl font-bold text-lg"
            >
              Book on WhatsApp
            </a>

            <a
              href="#fleet"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold text-lg"
            >
              View Fleet
            </a>
          </div>
        </div>
      </section>

      {/* FLEET */}
      <section id="fleet" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12">
            Our Fleet
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-3xl font-bold mb-4">
                Piaggio Liberty S 125cc
              </h3>

              <p>Available: 6 scooters</p>

              <div className="mt-4">
                <p>June: €40/day</p>
                <p>July: €45/day</p>
                <p>August: €50/day</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-3xl font-bold mb-4">
                Kymco Like 125cc
              </h3>

              <p>Available: 4 scooters</p>

              <div className="mt-4">
                <p>June: €40/day</p>
                <p>July: €45/day</p>
                <p>August: €50/day</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-3xl font-bold mb-4">
                Kymco Agility 125cc
              </h3>

              <p>Available: 14 scooters</p>

              <div className="mt-4">
                <p>June: €40/day</p>
                <p>July: €45/day</p>
                <p>August: €50/day</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONDITIONS */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12">
            Rental Conditions
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-blue-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-3">
                Helmets Included
              </h3>
              <p>Free helmets included with every rental.</p>
            </div>

            <div className="bg-blue-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-3">
                Deposit
              </h3>
              <p>
                €150 cash deposit required at pickup.
              </p>
            </div>

            <div className="bg-blue-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-3">
                Pick-Up Only
              </h3>
              <p>
                Collection and return only at our Magaluf shop.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold mb-8">
            Contact Us
          </h2>

          <p className="mb-4">
            Avinguda de l'Olivera 5
          </p>

          <p className="mb-4">
            07181 Magaluf - Mallorca
          </p>

          <p className="mb-4">
            +34 604245023
          </p>

          <p className="mb-8">
            expositorent@gmail.com
          </p>

          <a
            href="https://wa.me/34604245023"
            className="bg-green-500 px-8 py-4 rounded-xl font-bold text-lg inline-block"
          >
            Book on WhatsApp
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-8 text-center">
        <p>
          © 2025 Esposito Rent Mallorca - All Rights Reserved
        </p>
      </footer>

    </main>
  );
}