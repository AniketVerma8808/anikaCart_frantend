import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Send
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-white">

      {/* 🔥 TOP FEATURES BAR */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">

          <div className="flex items-center gap-3">
            🚚 <span>Free Shipping ₹499+</span>
          </div>
          <div className="flex items-center gap-3">
            🔒 <span>Secure Payments</span>
          </div>
          <div className="flex items-center gap-3">
            🔄 <span>Easy Returns</span>
          </div>
          <div className="flex items-center gap-3">
            📞 <span>24/7 Support</span>
          </div>

        </div>
      </div>

      {/* ================= MAIN ================= */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* 🔥 BRAND */}
        <div>
          <h2
            className="text-2xl font-bold"
            style={{
              background: "linear-gradient(90deg, #FF6B00, #6D28D9)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            AnikaCart
          </h2>

          <p className="text-light mt-3 text-sm leading-relaxed">
            Sab kuch, ek jagah. Best deals on fashion, electronics,
            home & more with fast delivery across India.
          </p>

          {/* Social */}
          <div className="flex gap-4 mt-5">
            <Facebook className="cursor-pointer hover:text-primary transition-fast" size={18} />
            <Instagram className="cursor-pointer hover:text-primary transition-fast" size={18} />
            <Twitter className="cursor-pointer hover:text-primary transition-fast" size={18} />
            <Youtube className="cursor-pointer hover:text-primary transition-fast" size={18} />
          </div>
        </div>

        {/* 🛒 SHOP */}
        <div>
          <h5 className="text-primary font-semibold mb-4">Shop</h5>
          <ul className="space-y-2 text-sm text-light">
            <li><Link to="/fashion" className="hover:text-primary transition-fast">Fashion</Link></li>
            <li><Link to="/electronics" className="hover:text-primary transition-fast">Electronics</Link></li>
            <li><Link to="/home" className="hover:text-primary transition-fast">Home & Kitchen</Link></li>
            <li><Link to="/beauty" className="hover:text-primary transition-fast">Beauty</Link></li>
            <li><Link to="/grocery" className="hover:text-primary transition-fast">Grocery</Link></li>
          </ul>
        </div>

        {/* 📞 SUPPORT */}
        <div>
          <h5 className="text-primary font-semibold mb-4">Support</h5>
          <ul className="space-y-2 text-sm text-light">
            <li><Link to="/contact" className="hover:text-primary transition-fast">Contact Us</Link></li>
            <li><Link to="/track-order" className="hover:text-primary transition-fast">Track Order</Link></li>
            <li><Link to="/returns" className="hover:text-primary transition-fast">Return Policy</Link></li>
            <li><Link to="/privacy" className="hover:text-primary transition-fast">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-primary transition-fast">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* 📩 NEWSLETTER */}
        <div>
          <h5 className="text-primary font-semibold mb-4">Stay Updated</h5>

          <p className="text-light text-sm mb-3">
            Get offers & updates directly to your inbox.
          </p>

          <div className="flex rounded-md overflow-hidden shadow-soft">
            <input
              type="email"
              placeholder="Enter email"
              className="px-3 py-2 text-sm w-full outline-none text-black"
            />
            <button className="px-4 bg-primary text-white flex items-center justify-center">
              <Send size={16} />
            </button>
          </div>

          {/* Payment */}
          <div className="mt-5 text-xs text-light">
            💳 We accept: Visa, MasterCard, UPI, Paytm
          </div>
        </div>

      </div>

      {/* 🔻 BOTTOM */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row justify-between items-center text-xs text-light gap-2">

          <span>
            © {new Date().getFullYear()} AnikaCart. All rights reserved.
          </span>

          <div className="flex gap-4">
            <Link to="/terms" className="hover:text-primary">Terms</Link>
            <Link to="/privacy" className="hover:text-primary">Privacy</Link>
            <Link to="/sitemap" className="hover:text-primary">Sitemap</Link>
          </div>

          <span className="text-primary">
            Made with ❤️ in India
          </span>

        </div>
      </div>

    </footer>
  );
};

export default Footer;