import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="text-3xl font-bold tracking-tight"
            >
              IK <span className="text-blue-500">Tech</span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              We build modern websites, web applications and digital
              solutions that help businesses grow online.
            </p>

            {/* Social Media */}
            <div className="mt-7 flex gap-3">

              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center
                rounded-xl bg-white/5 text-slate-400
                transition duration-300 hover:bg-blue-600
                hover:text-white"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center
                rounded-xl bg-white/5 text-slate-400
                transition duration-300 hover:bg-blue-600
                hover:text-white"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center
                rounded-xl bg-white/5 text-slate-400
                transition duration-300 hover:bg-blue-600
                hover:text-white"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center
                rounded-xl bg-white/5 text-slate-400
                transition duration-300 hover:bg-blue-600
                hover:text-white"
              >
                <FaGithub />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-sm text-slate-400 transition hover:text-[#F47A20]"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="text-sm text-slate-400 transition hover:text-[#F47A20]"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="text-sm text-slate-400 transition hover:text-[#F47A20]"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/portfolio"
                  className="text-sm text-slate-400 transition hover:text-[#F47A20]"
                >
                  Portfolio
                </Link>
              </li>

              <li>
                <Link
                  to="/pricing"
                  className="text-sm text-slate-400 transition hover:text-[#F47A20]"
                >
                  Pricing
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-sm text-slate-400 transition hover:text-[#F47A20]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold">
              Services
            </h3>

            <ul className="mt-5 space-y-3">

              <li>
                <Link
                  to="/services/web-development-data-solutions"
                  className="text-sm text-slate-400 transition hover:text-orange-500"
                >
                  Web Development & Data Analytics
                </Link>
              </li>

              <li>
                <Link
                  to="/services/e-commerce-development"
                  className="text-sm text-slate-400 transition hover:text-orange-500"
                >
                  E-Commerce Development
                </Link>
              </li>

              <li>
                <Link
                  to="/services/ui-ux-design"
                  className="text-sm text-slate-400 transition hover:text-orange-500"
                >
                  UI/UX Design
                </Link>
              </li>

              <li>
                <Link
                  to="/services/seo-digital-marketing"
                  className="text-sm text-slate-400 transition hover:text-orange-500"
                >
                  SEO & Digital Marketing
                </Link>
              </li>

            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="text-lg font-semibold">
              Let's Work Together
            </h3>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Have a project in mind? Let's discuss your idea and
              build something powerful together.
            </p>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center
              rounded-xl bg-orange-500 px-6 py-3
              text-sm font-semibold text-white
              transition duration-300
              hover:bg-blue-600
              hover:-translate-y-1
              hover:shadow-lg"
            >
              Get a Free Quote
              <span className="ml-2">→</span>
            </Link>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6
        flex flex-col gap-4 text-center
        md:flex-row md:items-center md:justify-between md:text-left">

          <p className="text-sm text-slate-500">
            © 2026 IK Tech Digital And Business Solutions. All Rights Reserved.
          </p>

          <div className="flex justify-center gap-6">
            <Link
              to="/privacy-policy"
              className="text-sm text-slate-500 transition hover:text-[#F47A20]"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-sm text-slate-500 transition hover:text-[#F47A20]"
            >
              Terms & Conditions
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;