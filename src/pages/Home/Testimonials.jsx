import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Anjali Sharma",
    role: "Fashion Buyer",
    review:
      "Amazing quality products and super fast delivery. Packaging was also very premium. Loved the experience!",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Regular Customer",
    review:
      "Best online shopping experience I’ve had. Prices are great and product quality is top-notch.",
    rating: 4,
  },
  {
    id: 3,
    name: "Priya Singh",
    role: "Beauty Enthusiast",
    review:
      "I always find trending beauty products here at great discounts. Highly recommended!",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="bg-surface py-14 md:py-20 px-3 md:px-4">

      <div className="max-w-7xl mx-auto">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-10">
          <h2 className="font-heading text-2xl md:text-3xl text-secondary font-semibold">
            What Our Customers Say
          </h2>

          <p className="text-light mt-2 text-sm md:text-base">
            Real feedback from happy shoppers 💬
          </p>
        </div>

        {/* ================= GRID ================= */}
        <div className="
          grid 
          grid-cols-1 
          md:grid-cols-3 
          gap-6
        ">

          {testimonials.map((item) => (
            <div
              key={item.id}
              className="card shadow-soft hover:shadow-hover transition-slow"
            >

              {/* Stars */}
              <div className="flex items-center gap-1 mb-3 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < item.rating ? "currentColor" : "none"}
                    className={i < item.rating ? "text-primary" : "text-border"}
                  />
                ))}
              </div>

              {/* Review */}
              <p className="text-sm text-light leading-relaxed">
                "{item.review}"
              </p>

              {/* User Info */}
              <div className="mt-5">
                <h4 className="font-heading text-secondary font-medium">
                  {item.name}
                </h4>
                <p className="text-xs text-light">{item.role}</p>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Testimonials;