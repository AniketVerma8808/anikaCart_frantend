import { Link } from "react-router-dom";

const DealsBanner = () => {
  return (
    <section className="bg-surface py-6 md:py-10">
      <div className="max-w-7xl mx-auto px-3 md:px-4">

        {/* 🔥 HEADING */}
        <div className="mb-6 md:mb-8">
          <h2 className="text-xl md:text-2xl font-heading font-semibold">
            Hot Deals
          </h2>
          <p className="text-light text-sm">
            Don’t miss out on these limited-time offers
          </p>
        </div>

        {/* 🔥 MAIN LAYOUT */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">

          {/* 🟠 BIG DEAL */}
          <div
            className="
              md:col-span-2 relative overflow-hidden rounded-2xl
              text-white p-6 md:p-10
              flex flex-col justify-center
              min-h-[220px] md:min-h-[260px]
              shadow-soft hover:shadow-hover transition-slow
            "
            style={{
              background:
                "linear-gradient(90deg, var(--color-primary), #6D28D9)",
            }}
          >
            <h2 className="text-xl md:text-3xl font-heading font-semibold mb-2">
              Mega Sale is Live 🔥
            </h2>

            <p className="text-sm md:text-base opacity-90 mb-4 max-w-md">
              Up to 50% OFF on Fashion, Electronics & Lifestyle products.
              Limited time offer.
            </p>

            <Link
              to="/shop"
              className="btn bg-white text-primary w-fit hover:scale-105"
            >
              Shop Now →
            </Link>

            {/* Glow */}
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          </div>

          {/* 🔵 RIGHT SIDE (STACK FIX) */}
          <div className="grid grid-rows-2 gap-4 md:gap-6">

            {/* CARD 1 */}
            <div
              className="
                h-full bg-white border border-default
                rounded-2xl p-5 flex flex-col justify-between
                shadow-soft hover:shadow-hover
                hover:-translate-y-1 transition-slow
              "
            >
              <div>
                <span className="text-xs text-primary font-medium">
                  LIMITED DEAL
                </span>

                <h3 className="text-lg font-semibold text-secondary mt-1">
                  Electronics Sale
                </h3>

                <p className="text-light text-sm">
                  Up to 40% OFF on gadgets
                </p>
              </div>

              <Link
                to="/category/electronics"
                className="text-primary text-sm font-medium mt-4 hover:underline"
              >
                Explore →
              </Link>
            </div>

            {/* CARD 2 */}
            <div
              className="
                h-full bg-white border border-default
                rounded-2xl p-5 flex flex-col justify-between
                shadow-soft hover:shadow-hover
                hover:-translate-y-1 transition-slow
              "
            >
              <div>
                <span className="text-xs text-primary font-medium">
                  TRENDING
                </span>

                <h3 className="text-lg font-semibold text-secondary mt-1">
                  Fashion Deals
                </h3>

                <p className="text-light text-sm">
                  Flat 30% OFF on clothing
                </p>
              </div>

              <Link
                to="/category/fashion"
                className="text-primary text-sm font-medium mt-4 hover:underline"
              >
                Shop Now →
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default DealsBanner;