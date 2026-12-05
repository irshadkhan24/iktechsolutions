
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const footerReveal = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white">

      {/* MAIN FOOTER */}

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}

          <motion.div
            variants={footerReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
          >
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

            {/* SOCIAL MEDIA */}

            <div className="mt-7 flex gap-3">

              {[
                {
                  icon: FaFacebookF,
                  label: "Facebook",
                },
                {
                  icon: FaInstagram,
                  label: "Instagram",
                },
                {
                  icon: FaLinkedinIn,
                  label: "LinkedIn",
                },
                {
                  icon: FaGithub,
                  label: "GitHub",
                },
              ].map((social, index) => {
                const SocialIcon = social.icon;

                return (
                  <motion.a
                    key={social.label}
                    href="#"
                    aria-label={social.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.1 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08,
                    }}
                    whileHover={{ y: -4 }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-400 transition duration-300 hover:bg-blue-600 hover:text-white"
                  >
                    <SocialIcon />
                  </motion.a>
                );
              })}

            </div>
          </motion.div>

          {/* QUICK LINKS */}

          <motion.div
            variants={footerReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">

              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Portfolio", path: "/portfolio" },
                { name: "Pricing", path: "/pricing" },
                { name: "Contact", path: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-sm text-slate-400 transition hover:text-[#F47A20]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}

            </ul>
          </motion.div>

          {/* SERVICES */}

          <motion.div
            variants={footerReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            transition={{ delay: 0.2 }}
          >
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
          </motion.div>

          {/* CTA */}

          <motion.div
            variants={footerReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold">
              Let's Work Together
            </h3>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Have a project in mind? Let's discuss your idea and
              build something powerful together.
            </p>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:shadow-lg"
            >
              Get a Free Quote
              <span className="ml-2">→</span>
            </Link>
          </motion.div>

        </div>
      </div>

      {/* BOTTOM FOOTER */}

      <div className="border-t border-white/10">

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-center md:flex-row md:items-center md:justify-between md:text-left"
        >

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

        </motion.div>

      </div>

    </footer>
  );
};

export default Footer;
