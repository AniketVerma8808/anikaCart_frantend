import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const slides = [
  {
    id: 1,
    title: "Summer Collection",
    highlight: "Now Live!",
    desc: "Discover the latest trends in fashion, beauty & lifestyle.",
    image:
      "https://images.unsplash.com/photo-1600180758890-6c3b6c1a7c06?q=80&w=1200",
  },
  {
    id: 2,
    title: "New Arrivals",
    highlight: "Trending Now",
    desc: "Upgrade your wardrobe with premium styles.",
    image:
      "https://images.unsplash.com/photo-1520975922203-bb6fbc0c0d0d?q=80&w=1200",
  },
];

const Hero = () => {
  const [active, setActive] = useState(0);

  const next = () => setActive((p) => (p + 1) % slides.length);
  const prev = () => setActive((p) => (p - 1 + slides.length) % slides.length);

  return (
    <section className="bg-surface py-4 md:py-6">
      <div className="max-w-7xl mx-auto px-3 md:px-4">

        {/* HERO CARD */}
        <div className="relative bg-white rounded-2xl shadow-soft hover:shadow-hover transition overflow-hidden">

          <div className="grid md:grid-cols-2 items-center gap-6 p-6 md:p-10 lg:p-12">

            {/* LEFT */}
            <div className="space-y-4">

              <span className="inline-block bg-primary text-white text-xs px-3 py-1 rounded-full">
                NEW ARRIVALS
              </span>

              <h1 className="text-3xl md:text-5xl font-heading font-semibold leading-tight">
                {slides[active].title}
                <br />
                <span className="text-primary">
                  {slides[active].highlight}
                </span>
              </h1>

              <p className="text-light max-w-md">
                {slides[active].desc}
              </p>

              {/* CTA */}
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 text-white rounded-lg shadow-soft hover:scale-105 transition"
                style={{
                  background:
                    "linear-gradient(90deg, #FF6B00, #6D28D9)",
                }}
              >
                Shop Now →
              </Link>

            </div>

            {/* RIGHT IMAGE */}
            <div className="flex justify-center md:justify-end">
              <img
                src={slides[active].image}
                alt="banner"
                className="h-[240px] md:h-[340px] object-contain drop-shadow-lg hover:scale-105 transition"
              />
            </div>

          </div>

          {/* NAV BUTTONS */}
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white shadow-soft p-2 rounded-full hover:scale-110 transition"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white shadow-soft p-2 rounded-full hover:scale-110 transition"
          >
            <ChevronRight size={18} />
          </button>

          {/* DOTS */}
          <div className="flex justify-center gap-2 pb-4">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`h-2 w-2 rounded-full ${
                  i === active ? "bg-primary" : "bg-gray-light"
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;