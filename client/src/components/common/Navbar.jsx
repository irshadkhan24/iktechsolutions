import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  HiOutlineBars3,
  HiOutlineXMark,
  HiOutlineChevronDown,
} from "react-icons/hi2";
import Button from "../ui/Button";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `relative py-2 font-medium transition duration-300 ${isActive
      ? "text-blue-600"
      : "text-gray-700 hover:text-blue-600"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* ================= COMPANY LOGO ================= */}
        <NavLink
          to="/"
          onClick={closeMobileMenu}
          className="flex shrink-0 items-center"
        >
          <img
            src="/images/iktech1.png"
            alt="IK Tech Digital and Business Solutions"
            className="h-[76px] w-[250px] object-contain object-left"
          />
        </NavLink>

        {/* ================= DESKTOP NAVBAR ================= */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8">

            {/* Home */}
            <li>
              <NavLink
                to="/"
                end
                className={navLinkClass}
              >
                Home
              </NavLink>
            </li>

            {/* About */}
            <li>
              <NavLink
                to="/about"
                className={navLinkClass}
              >
                About
              </NavLink>
            </li>

            {/* ================= SERVICES DROPDOWN ================= */}
            <li className="group relative">
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `flex items-center gap-1 py-2 font-medium transition duration-300 ${isActive
                    ? "text-blue-600"
                    : "text-gray-700 hover:text-blue-600"
                  }`
                }
              >
                Services

                <HiOutlineChevronDown className="text-sm transition duration-300 group-hover:rotate-180" />
              </NavLink>

              {/* Dropdown */}
              <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 translate-y-3 rounded-2xl border border-gray-100 bg-white p-3 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

                <NavLink
                  to="/services/web-development-data-solutions"
                  className="block rounded-xl px-4 py-3 transition hover:bg-blue-50"
                >
                  <p className="font-semibold text-gray-900">
                    Web Development & Data Analytics
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Software, Web applications & data-driven solutions
                  </p>
                </NavLink>



                <NavLink
                  to="/services/e-commerce-development"
                  className="block rounded-xl px-4 py-3 transition hover:bg-blue-50"
                >
                  <p className="font-semibold text-gray-900">
                    E-Commerce Development
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Powerful online stores
                  </p>
                </NavLink>

                <NavLink
                  to="/services/ui-ux-design"
                  className="block rounded-xl px-4 py-3 transition hover:bg-blue-50"
                >
                  <p className="font-semibold text-gray-900">
                    UI/UX Design
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Clean and user-friendly interfaces
                  </p>
                </NavLink>

                <NavLink
                  to="/services/seo-digital-marketing"
                  className="block rounded-xl px-4 py-3 transition hover:bg-blue-50"
                >
                  <p className="font-semibold text-gray-900">
                    SEO & Digital Marketing
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Improve online visibility
                  </p>
                </NavLink>



              </div>
            </li>

            {/* Portfolio */}
            <li>
              <NavLink
                to="/portfolio"
                className={navLinkClass}
              >
                Portfolio
              </NavLink>
            </li>

            {/* Pricing */}
            <li>
              <NavLink
                to="/pricing"
                className={navLinkClass}
              >
                Pricing
              </NavLink>
            </li>

            {/* Contact */}
            <li>
              <NavLink
                to="/contact"
                className={navLinkClass}
              >
                Contact
              </NavLink>
            </li>

          </ul>
        </nav>

        {/* ================= RIGHT SIDE ================= */}
        <div className="flex items-center gap-3">

          {/* Get a Quote */}
          <NavLink to="/contact" className="hidden sm:block">
            <Button>
              Get a Quote
            </Button>
          </NavLink>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-3xl text-gray-700 transition hover:bg-gray-100 hover:text-blue-600 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <HiOutlineXMark />
            ) : (
              <HiOutlineBars3 />
            )}
          </button>

        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white lg:hidden">
          <nav className="mx-auto max-w-7xl px-5 py-5">

            <div className="flex flex-col">

              {/* Home */}
              <NavLink
                to="/"
                end
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 font-medium transition ${isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                Home
              </NavLink>

              {/* About */}
              <NavLink
                to="/about"
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 font-medium transition ${isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                About
              </NavLink>

              {/* Mobile Services */}
              <div>
                <button
                  type="button"
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  <span>Services</span>

                  <HiOutlineChevronDown
                    className={`transition duration-300 ${servicesOpen ? "rotate-180 text-blue-600" : ""
                      }`}
                  />
                </button>

                {servicesOpen && (
                  <div className="ml-3 mt-2 space-y-2 border-l-2 border-blue-100 pl-3">

                    <NavLink
                      to="/services/web-development-data-solutions"
                      onClick={closeMobileMenu}
                      className="block rounded-xl border border-blue-100 bg-blue-50/70 p-4 transition hover:bg-blue-50"
                    >
                      <p className="font-semibold text-gray-900">
                        Web Development & Data Analytics
                      </p>
                      <p className="mt-1 text-sm leading-6 text-gray-500">
                        Software, Web applications & data-driven solutions
                      </p>
                    </NavLink>

                    <NavLink
                      to="/services/e-commerce-development"
                      onClick={closeMobileMenu}
                      className="block rounded-xl border border-gray-100 bg-white p-4 transition hover:border-blue-100 hover:bg-blue-50"
                    >
                      <p className="font-semibold text-gray-900">
                        E-Commerce Development
                      </p>
                      <p className="mt-1 text-sm leading-6 text-gray-500">
                        Powerful online stores
                      </p>
                    </NavLink>

                    <NavLink
                      to="/services/ui-ux-design"
                      onClick={closeMobileMenu}
                      className="block rounded-xl border border-gray-100 bg-white p-4 transition hover:border-blue-100 hover:bg-blue-50"
                    >
                      <p className="font-semibold text-gray-900">
                        UI/UX Design
                      </p>
                      <p className="mt-1 text-sm leading-6 text-gray-500">
                        Clean and user-friendly interfaces
                      </p>
                    </NavLink>

                    <NavLink
                      to="/services/seo-digital-marketing"
                      onClick={closeMobileMenu}
                      className="block rounded-xl border border-gray-100 bg-white p-4 transition hover:border-blue-100 hover:bg-blue-50"
                    >
                      <p className="font-semibold text-gray-900">
                        SEO & Digital Marketing
                      </p>
                      <p className="mt-1 text-sm leading-6 text-gray-500">
                        Improve online visibility
                      </p>
                    </NavLink>

                  </div>
                )}
              </div>


              {/* Portfolio */}
              <NavLink
                to="/portfolio"
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 font-medium transition ${isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                Our Project
              </NavLink>

              {/* Pricing */}
              <NavLink
                to="/pricing"
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 font-medium transition ${isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                Pricing
              </NavLink>

              {/* Contact */}
              <NavLink
                to="/contact"
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 font-medium transition ${isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                Contact
              </NavLink>

              {/* Mobile Quote Button */}
              <NavLink
                to="/contact"
                onClick={closeMobileMenu}
                className="mt-4"
              >
                <Button>
                  Get a Quote
                </Button>
              </NavLink>

            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;