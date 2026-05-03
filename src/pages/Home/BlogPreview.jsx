import { Link } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "Top 10 Luxury Watches",
    image: "/images/blog1.jpg",
    date: "Jan 10, 2026",
  },
  {
    id: 2,
    title: "Winter Fashion Trends 2026",
    image: "/images/blog2.jpg",
    date: "Jan 12, 2026",
  },
];

const BlogPreview = () => (
  <section className="max-w-7xl mx-auto py-16 px-6">
    <h2 className="text-3xl font-heading text-secondary mb-8">From Our Blog</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {blogs.map((blog) => (
        <Link
          key={blog.id}
          to={`/blog/${blog.id}`}
          className="group rounded-xl overflow-hidden shadow-lg"
        >
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="p-4">
            <p className="text-gray-light text-sm">{blog.date}</p>
            <h3 className="text-secondary font-medium mt-1">{blog.title}</h3>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default BlogPreview;
