import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-6 lg:px-24 xl:px-40 py-16 bg-black text-white">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-extrabold text-2xl mb-4">Japanese Master Chef</h3>
          <p className="text-base text-gray-300 mb-6 leading-relaxed">
            Celebrating the precision, seasonality, and elegance of traditional
            and modern Japanese cuisine through its most respected master chefs.
          </p>
          <div className="inline-flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Follow Japanese Master Chef on Facebook"
              className="text-2xl text-gray-300 hover:text-white transition-colors"
            >
              <FaFacebook aria-hidden="true" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Follow Japanese Master Chef on Twitter"
              className="text-2xl text-gray-300 hover:text-white transition-colors"
            >
              <FaTwitter aria-hidden="true" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Follow Japanese Master Chef on Instagram"
              className="text-2xl text-gray-300 hover:text-white transition-colors"
            >
              <FaInstagram aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-extrabold text-xl mb-4">Quick Links</h4>
          <nav aria-label="Footer navigation" className="flex flex-col gap-3">
            <Link
              className="text-base text-gray-300 hover:text-white transition-colors"
              to="/"
            >
              Home
            </Link>
            <Link
              className="text-base text-gray-300 hover:text-white transition-colors"
              to="/blog"
            >
              Blog
            </Link>
            <Link
              className="text-base text-gray-300 hover:text-white transition-colors"
              to="/login"
            >
              Login
            </Link>
            <Link
              className="text-base text-gray-300 hover:text-white transition-colors"
              to="/register"
            >
              Register
            </Link>
          </nav>
        </div>

        <div>
          <h4 className="font-extrabold text-xl mb-4">Contact Us</h4>
          <div className="space-y-3 text-base text-gray-300">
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

      <hr className="border-gray-800 my-10" />
      <p className="text-sm text-gray-400 text-center">
        © {currentYear} All rights reserved, Japanese Master Chef
      </p>
    </footer>
  );
};

export default Footer;
