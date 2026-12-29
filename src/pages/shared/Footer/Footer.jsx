import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-6 lg:px-24 xl:px-40 py-16 bg-neutral text-neutral-content border-t border-base-300/20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-extrabold text-2xl mb-4">Japanese Master Chef</h3>
          <p className="text-base text-neutral-content/80 mb-6 leading-relaxed">
            Celebrating the precision, seasonality, and elegance of traditional
            and modern Japanese cuisine through its most respected master chefs.
          </p>
          <div className="inline-flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Follow Japanese Master Chef on Facebook"
              className="text-2xl text-neutral-content/80 hover:text-white transition-colors"
            >
              <FaFacebook aria-hidden="true" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Follow Japanese Master Chef on Twitter"
              className="text-2xl text-neutral-content/80 hover:text-white transition-colors"
            >
              <FaTwitter aria-hidden="true" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Follow Japanese Master Chef on Instagram"
              className="text-2xl text-neutral-content/80 hover:text-white transition-colors"
            >
              <FaInstagram aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-extrabold text-xl mb-4">Quick Links</h4>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-3">
            <Link className="text-neutral-content/80 hover:text-white" to="/">
              Home
            </Link>
            <Link
              className="text-neutral-content/80 hover:text-white"
              to="/recipes"
            >
              Recipes Explorer
            </Link>
            <Link
              className="text-neutral-content/80 hover:text-white"
              to="/favorites"
            >
              Saved Cookbook
            </Link>
            <Link
              className="text-neutral-content/80 hover:text-white"
              to="/blog"
            >
              Blog &amp; Q&amp;A
            </Link>
            <Link
              className="text-neutral-content/80 hover:text-white"
              to="/login"
            >
              Login
            </Link>
            <Link
              className="text-neutral-content/80 hover:text-white"
              to="/register"
            >
              Register
            </Link>
          </nav>
        </div>

        <div>
          <h4 className="font-extrabold text-xl mb-4">Contact Us</h4>
          <div className="space-y-3 text-base text-neutral-content/80">
            <p>
              <span className="font-semibold text-white">Phone:</span> +81 42
              000 0000
            </p>
            <p>
              <span className="font-semibold text-white">Email:</span>{" "}
              japanese@masterchef.com
            </p>
            <p>
              <span className="font-semibold text-white">Address:</span>{" "}
              302-1055, Higashiteragata, Tama-shi, Tokyo
            </p>
          </div>
        </div>
      </div>

      <hr className="border-white/10 my-10" />
      <p className="text-sm text-neutral-content/70 text-center">
        © {currentYear} All rights reserved, Japanese Master Chef
      </p>
    </footer>
  );
};

export default Footer;
