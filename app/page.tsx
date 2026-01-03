export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070"
            alt="Wedding couple"
            className="w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-teal-900/30 via-cyan-900/30 to-emerald-900/30"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <p className="font-great-vibes text-3xl md:text-4xl text-teal-200 mb-4">We're getting married</p>
          <h1 className="font-cormorant text-7xl md:text-9xl font-light text-white mb-6 tracking-wide drop-shadow-lg">
            Sarah <span className="font-great-vibes text-5xl md:text-7xl text-teal-200">&</span> Michael
          </h1>
          <div className="flex items-center justify-center gap-4 text-teal-50 text-lg md:text-xl font-light tracking-widest drop-shadow-md">
            <span>DECEMBER</span>
            <span className="font-cormorant text-5xl md:text-6xl text-teal-200">28</span>
            <span>2026</span>
          </div>
          <div className="mt-12">
            <a
              href="#rsvp"
              className="inline-block px-12 py-4 bg-[#448080] text-white font-light tracking-widest hover:bg-[#3a6b6b] transition-all duration-300 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              RSVP NOW
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-great-vibes text-4xl text-[#448080] mb-4">How We Met</p>
            <h2 className="font-cormorant text-5xl md:text-6xl font-light text-gray-800">Our Love Story</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                  <span className="font-great-vibes text-2xl text-[#448080]">1</span>
                </div>
                <div>
                  <h3 className="font-cormorant text-2xl font-semibold text-gray-800 mb-2">First Meeting</h3>
                  <p className="text-gray-600 font-light leading-relaxed">We met at a local coffee shop in 2019. What started as a simple conversation about our favorite books turned into hours of laughter and connection.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center flex-shrink-0">
                  <span className="font-great-vibes text-2xl text-[#448080]">2</span>
                </div>
                <div>
                  <h3 className="font-cormorant text-2xl font-semibold text-gray-800 mb-2">First Date</h3>
                  <p className="text-gray-600 font-light leading-relaxed">Our first date was a sunset picnic at the beach. We watched the waves, shared stories, and knew this was something special.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <span className="font-great-vibes text-2xl text-[#448080]">3</span>
                </div>
                <div>
                  <h3 className="font-cormorant text-2xl font-semibold text-gray-800 mb-2">The Proposal</h3>
                  <p className="text-gray-600 font-light leading-relaxed">On a starry night in Paris, under the Eiffel Tower, Michael got down on one knee. Sarah said yes before he could even finish the question!</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-teal-300 via-cyan-300 to-emerald-300 flex items-center justify-center shadow-2xl">
                <div className="text-center text-white">
                  <svg className="w-32 h-32 mx-auto mb-4 opacity-80" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                  <p className="font-great-vibes text-3xl">Forever</p>
                  <p className="font-cormorant text-xl">& Always</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Details Section */}
      <section id="details" className="py-24 px-4 bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-great-vibes text-4xl text-[#448080] mb-4">Save The Date</p>
            <h2 className="font-cormorant text-5xl md:text-6xl font-light text-gray-800">Wedding Details</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Ceremony */}
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#448080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                  </svg>
                </div>
                <h3 className="font-cormorant text-3xl font-semibold text-gray-800 mb-2">Ceremony</h3>
                <p className="text-[#448080] font-light">3:00 PM</p>
              </div>
              <div className="space-y-4 text-center">
                <div>
                  <p className="text-gray-800 font-medium">Rose Garden Estate</p>
                  <p className="text-gray-600 font-light">123 Blossom Lane</p>
                  <p className="text-gray-600 font-light">Napa Valley, CA 94558</p>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-gray-600 font-light text-sm">Semi-formal attire</p>
                  <p className="text-gray-600 font-light text-sm">Outdoor garden ceremony</p>
                </div>
              </div>
            </div>

            {/* Reception */}
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-cyan-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#448080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18z"></path>
                  </svg>
                </div>
                <h3 className="font-cormorant text-3xl font-semibold text-gray-800 mb-2">Reception</h3>
                <p className="text-[#448080] font-light">6:00 PM - Midnight</p>
              </div>
              <div className="space-y-4 text-center">
                <div>
                  <p className="text-gray-800 font-medium">The Grand Ballroom</p>
                  <p className="text-gray-600 font-light">456 Celebration Avenue</p>
                  <p className="text-gray-600 font-light">Napa Valley, CA 94558</p>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-gray-600 font-light text-sm">Dinner, dancing & celebration</p>
                  <p className="text-gray-600 font-light text-sm">Open bar all evening</p>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mt-16 bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="font-cormorant text-3xl font-semibold text-gray-800 text-center mb-8">Wedding Day Timeline</h3>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-2xl font-cormorant text-[#448080] mb-2">3:00 PM</p>
                <p className="text-gray-600 font-light">Ceremony Begins</p>
              </div>
              <div>
                <p className="text-2xl font-cormorant text-[#448080] mb-2">4:30 PM</p>
                <p className="text-gray-600 font-light">Cocktail Hour</p>
              </div>
              <div>
                <p className="text-2xl font-cormorant text-[#448080] mb-2">6:00 PM</p>
                <p className="text-gray-600 font-light">Dinner & Toasts</p>
              </div>
              <div>
                <p className="text-2xl font-cormorant text-[#448080] mb-2">9:00 PM</p>
                <p className="text-gray-600 font-light">Dancing Begins</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RSVP Section */}
      <section id="rsvp" className="py-24 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-great-vibes text-4xl text-[#448080] mb-4">Will You Join Us?</p>
            <h2 className="font-cormorant text-5xl md:text-6xl font-light text-gray-800 mb-4">RSVP</h2>
            <p className="text-gray-600 font-light">Please respond by November 28, 2026</p>
          </div>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-light mb-2">First Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#448080] focus:ring-2 focus:ring-teal-100 outline-none transition-all font-light"
                  placeholder="Your first name"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-light mb-2">Last Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#448080] focus:ring-2 focus:ring-teal-100 outline-none transition-all font-light"
                  placeholder="Your last name"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-light mb-2">Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#448080] focus:ring-2 focus:ring-teal-100 outline-none transition-all font-light"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-light mb-2">Will you be attending?</label>
              <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#448080] focus:ring-2 focus:ring-teal-100 outline-none transition-all font-light">
                <option value="">Please select</option>
                <option value="yes">Joyfully Accept</option>
                <option value="no">Regretfully Decline</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-light mb-2">Number of Guests</label>
              <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#448080] focus:ring-2 focus:ring-teal-100 outline-none transition-all font-light">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-light mb-2">Dietary Restrictions</label>
              <textarea
                rows={3}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#448080] focus:ring-2 focus:ring-teal-100 outline-none transition-all font-light resize-none"
                placeholder="Please let us know of any dietary restrictions or allergies"
              ></textarea>
            </div>

            <div>
              <label className="block text-gray-700 font-light mb-2">Message for the Couple (Optional)</label>
              <textarea
                rows={3}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#448080] focus:ring-2 focus:ring-teal-100 outline-none transition-all font-light resize-none"
                placeholder="Share your wishes or memories"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#448080] text-white font-light tracking-widest hover:bg-[#3a6b6b] transition-all duration-300 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              SEND RSVP
            </button>
          </form>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-4 bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-great-vibes text-4xl text-[#448080] mb-4">Memories</p>
            <h2 className="font-cormorant text-5xl md:text-6xl font-light text-gray-800">Our Gallery</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              {
                url: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=800",
                alt: "Wedding ceremony"
              },
              {
                url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800",
                alt: "Wedding rings"
              },
              {
                url: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800",
                alt: "Bride and groom"
              },
              {
                url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800",
                alt: "Wedding bouquet"
              },
              {
                url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800",
                alt: "Wedding celebration"
              },
              {
                url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800",
                alt: "Wedding couple"
              }
            ].map((photo, index) => (
              <div
                key={index}
                className="aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
              >
                <img
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-cormorant text-5xl md:text-6xl font-light mb-4">
            Sarah <span className="font-great-vibes text-4xl text-[#448080]">&</span> Michael
          </h2>
          <p className="font-great-vibes text-3xl text-[#448080] mb-8">December 28, 2026</p>
          <div className="flex justify-center gap-8 mb-8">
            <a href="#" className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#448080] transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#448080] transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
              </svg>
            </a>
          </div>
          <p className="text-gray-400 font-light text-sm">
            Made with <span className="text-[#448080]">♥</span> by Sarah & Michael
          </p>
          <p className="text-gray-500 font-light text-xs mt-2">
            © 2026 All rights reserved
          </p>
        </div>
      </footer>
    </main>
  );
}
