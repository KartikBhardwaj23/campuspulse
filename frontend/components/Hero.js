export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 text-center">
      <span className="inline-block px-3 py-1 mb-4 text-xs font-medium text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full">
        Graphic Era University • Dehradun
      </span>
      <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
        Discover Every Campus Event in One Place
      </h1>
      <p className="max-w-2xl mx-auto text-gray-400 text-base md:text-lg mb-8">
        Stay updated with college fests, coding workshops, club meetups, and
        seminars happening around campus. Never miss out again.
      </p>
      <div className="flex items-center justify-center gap-4">
        <a
          href="#events"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
        >
          Explore Events
        </a>
        <a
          href="/about"
          className="px-6 py-3 border border-gray-700 hover:border-gray-500 text-gray-200 font-medium rounded-lg transition"
        >
          Learn More
        </a>
      </div>
    </section>
  );
}