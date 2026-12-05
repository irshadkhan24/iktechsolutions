
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiOutlineCheckCircle,
  HiOutlineArrowRight,
  HiOutlineSparkles,
  HiOutlineCodeBracket,
  HiOutlineChartBar,
  HiOutlineShoppingCart,
  HiOutlinePaintBrush,
  HiOutlineMagnifyingGlass,
} from "react-icons/hi2";

const Pricing = () => {
  const serviceCategories = [
    {
      category: "Web Development",
      icon: HiOutlineCodeBracket,
      description:
        "Modern websites and powerful web applications built around your business requirements.",
      services: [
        {
          name: "Modern Website Development",
          price: "₹15,000+",
          type: "One-time",
          description:
            "Professional and responsive websites for businesses, companies and service providers.",
          features: [
            "Professional Business Website",
            "Responsive Design",
            "Mobile & Desktop Optimization",
            "Contact Forms",
            "Basic SEO Setup",
            "Social Media Integration",
            "Deployment Support",
          ],
        },
        {
          name: "MERN Stack Development",
          price: "₹30,000+",
          type: "One-time",
          popular: true,
          description:
            "Full-stack web applications using MongoDB, Express.js, React.js and Node.js.",
          features: [
            "React.js Frontend",
            "Node.js & Express Backend",
            "MongoDB Database",
            "REST API Development",
            "JWT Authentication",
            "Role-Based Access",
            "Admin Dashboard",
            "Deployment Support",
          ],
        },
        {
          name: "Custom Web Applications",
          price: "₹40,000+",
          type: "One-time",
          description:
            "Custom business applications designed around your workflow and requirements.",
          features: [
            "Custom Business Features",
            "Database Integration",
            "Admin Dashboard",
            "User Authentication",
            "Role-Based Access",
            "REST APIs",
            "Custom Reports",
            "Technical Support",
          ],
        },
      ],
    },

    {
      category: "Data Analytics & MIS",
      icon: HiOutlineChartBar,
      description:
        "Turn your business data into meaningful insights, reports and easy-to-understand dashboards.",
      services: [
        {
          name: "Data Analysis",
          price: "₹8,000+",
          type: "Project-based",
          description:
            "Analyze business data to identify trends, performance and useful insights.",
          features: [
            "Data Cleaning",
            "Data Analysis",
            "Business Insights",
            "Performance Analysis",
            "Excel Data Analysis",
            "Summary Reports",
            "Trend Analysis",
          ],
        },
        {
          name: "MIS & Business Reporting",
          price: "₹5,000+",
          type: "Project-based",
          popular: true,
          description:
            "Professional MIS reports that help businesses monitor operations and performance.",
          features: [
            "MIS Reports",
            "Excel Reports",
            "Pivot Tables",
            "VLOOKUP / HLOOKUP",
            "Data Consolidation",
            "Management Reports",
            "Performance Reports",
          ],
        },
        {
          name: "Dashboards & Data Visualization",
          price: "₹10,000+",
          type: "Project-based",
          description:
            "Clear and interactive dashboards to monitor important business metrics.",
          features: [
            "Interactive Dashboards",
            "Charts & Graphs",
            "KPI Tracking",
            "Business Metrics",
            "Data Visualization",
            "Performance Tracking",
            "Management Dashboard",
          ],
        },
      ],
    },

    {
      category: "E-Commerce Development",
      icon: HiOutlineShoppingCart,
      description:
        "Professional online stores designed to help businesses sell products and manage orders online.",
      services: [
        {
          name: "Basic E-Commerce",
          price: "₹25,000+",
          type: "One-time",
          description:
            "A professional online store with essential e-commerce features.",
          features: [
            "Product Listing",
            "Product Categories",
            "Shopping Cart",
            "Responsive Design",
            "Order Enquiry",
            "Basic Admin Features",
            "Deployment Support",
          ],
        },
        {
          name: "Advanced E-Commerce",
          price: "₹40,000+",
          type: "One-time",
          popular: true,
          description:
            "Complete e-commerce solution with advanced business and customer features.",
          features: [
            "Product Management",
            "Shopping Cart",
            "User Authentication",
            "Order Management",
            "Payment Integration",
            "Admin Dashboard",
            "Customer Management",
            "Inventory Support",
          ],
        },
        {
          name: "Custom E-Commerce",
          price: "₹60,000+",
          type: "One-time",
          description:
            "Advanced e-commerce platforms with custom workflows and business functionality.",
          features: [
            "Custom E-Commerce Features",
            "Advanced Admin Panel",
            "Payment Integration",
            "Inventory Management",
            "Customer Management",
            "Order Management",
            "Custom Business Workflow",
            "Scalable Architecture",
          ],
        },
      ],
    },

    {
      category: "UI/UX Design",
      icon: HiOutlinePaintBrush,
      description:
        "Clean, modern and user-friendly interfaces designed for websites and web applications.",
      services: [
        {
          name: "Landing Page UI",
          price: "₹5,000+",
          type: "One-time",
          description:
            "Modern landing page design focused on presentation, usability and conversions.",
          features: [
            "Modern Layout",
            "Responsive Design",
            "Mobile UI",
            "CTA Sections",
            "Professional Typography",
            "Clean Visual Design",
          ],
        },
        {
          name: "Website UI/UX",
          price: "₹10,000+",
          type: "One-time",
          popular: true,
          description:
            "Complete website UI/UX designed for a professional and engaging user experience.",
          features: [
            "Complete Website Design",
            "Responsive UI",
            "User Experience Design",
            "Page Layouts",
            "Modern Components",
            "Design Consistency",
            "User-Friendly Navigation",
          ],
        },
        {
          name: "Web Application UI/UX",
          price: "₹15,000+",
          type: "One-time",
          description:
            "Professional interfaces for dashboards, portals and custom web applications.",
          features: [
            "Dashboard UI",
            "Web App Screens",
            "User Flow",
            "Responsive Design",
            "Reusable Components",
            "Modern Interface",
            "Business-Focused UX",
          ],
        },
      ],
    },

    {
      category: "SEO & Digital Marketing",
      icon: HiOutlineMagnifyingGlass,
      description:
        "Improve your online visibility and help your business reach more potential customers.",
      services: [
        {
          name: "Basic SEO",
          price: "₹5,000+",
          type: "Per Month",
          description:
            "Essential SEO services to improve your website's search engine visibility.",
          features: [
            "Website SEO Audit",
            "Keyword Research",
            "On-Page SEO",
            "Meta Optimization",
            "Basic Technical SEO",
            "Monthly Report",
          ],
        },
        {
          name: "Local SEO",
          price: "₹7,000+",
          type: "Per Month",
          popular: true,
          description:
            "Improve your local search visibility and help nearby customers discover your business.",
          features: [
            "Google Business Profile Support",
            "Local Keyword Research",
            "On-Page SEO",
            "Local Optimization",
            "Business Listings",
            "Monthly Reporting",
          ],
        },
        {
          name: "SEO + Digital Marketing",
          price: "₹12,000+",
          type: "Per Month",
          description:
            "A broader digital marketing solution for businesses looking to grow their online presence.",
          features: [
            "Complete SEO",
            "Local SEO",
            "Content Strategy",
            "Social Media Support",
            "Google Business Profile",
            "Online Visibility",
            "Performance Reports",
          ],
        },
      ],
    },
  ];

  return (
    <main className="bg-white text-gray-900">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-orange-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
              SIMPLE & TRANSPARENT PRICING
            </div>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Choose The Right
              <span className="text-orange-500"> Digital Solution</span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
              Flexible pricing for websites, web applications, data analytics,
              e-commerce, UI/UX design and digital marketing solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= ALL SERVICES & PRICING ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {serviceCategories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;

            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-24 last:mb-0"
              >

                {/* CATEGORY HEADER */}
                <div className="mx-auto mb-10 max-w-3xl text-center">

                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-600">
                    <CategoryIcon />
                  </div>

                  <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                    {String(categoryIndex + 1).padStart(2, "0")} / SERVICES
                  </p>

                  <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                    {category.category}
                  </h2>

                  <p className="mt-4 leading-8 text-gray-600">
                    {category.description}
                  </p>
                </div>

                {/* SERVICE CARDS */}
                <div className="grid gap-8 lg:grid-cols-3">

                  {category.services.map((service, index) => (
                    <motion.div
                      key={service.name}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.1,
                      }}
                      whileHover={{ y: -8 }}
                      className={`relative flex flex-col rounded-3xl border bg-white p-8 shadow-sm transition duration-300 hover:shadow-xl ${
                        service.popular
                          ? "border-orange-400 shadow-lg"
                          : "border-gray-200"
                      }`}
                    >

                      {/* POPULAR */}
                      {service.popular && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                          <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-orange-500 px-5 py-2 text-sm font-bold text-white shadow-lg">
                            <HiOutlineSparkles />
                            Most Popular
                          </span>
                        </div>
                      )}

                      {/* SERVICE NAME */}
                      <h3 className="text-2xl font-bold text-gray-900">
                        {service.name}
                      </h3>

                      {/* DESCRIPTION */}
                      <p className="mt-3 min-h-[80px] leading-7 text-gray-600">
                        {service.description}
                      </p>

                      {/* PRICE */}
                      <div className="mt-6">
                        <span className="text-4xl font-extrabold text-orange-500">
                          {service.price}
                        </span>

                        <p className="mt-1 text-sm font-medium text-gray-500">
                          {service.type}
                        </p>
                      </div>

                      {/* DIVIDER */}
                      <div className="my-7 border-t border-gray-200" />

                      {/* FEATURES */}
                      <ul className="flex-1 space-y-4">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-3"
                          >
                            <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-xl text-blue-600" />

                            <span className="text-sm leading-6 text-gray-700">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* BUTTON */}
                      <Link
                        to="/contact"
                        className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold transition ${
                          service.popular
                            ? "bg-blue-600 text-white hover:bg-orange-500"
                            : "border border-gray-300 bg-white text-gray-900 hover:border-orange-500 hover:text-orange-500"
                        }`}
                      >
                        Get Started
                        <HiOutlineArrowRight className="text-xl" />
                      </Link>
                    </motion.div>
                  ))}

                </div>
              </motion.div>
            );
          })}

        </div>
      </section>

      {/* ================= CUSTOM PRICING ================= */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">

          <p className="font-semibold text-orange-500">
            NEED SOMETHING CUSTOM?
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Let's Build A Solution Around Your Requirements
          </h2>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-600">
            Every business is different. If you need a custom website,
            web application, e-commerce platform, data dashboard, MIS
            reporting system, UI/UX design or digital marketing solution,
            we can create a package based on your requirements.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-bold text-white shadow-lg transition hover:bg-orange-500"
          >
            Discuss Your Project
            <HiOutlineArrowRight className="text-xl" />
          </Link>

        </div>
      </section>

      {/* ================= WHAT AFFECTS PRICE ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mx-auto max-w-3xl text-center">

            <p className="font-semibold text-orange-500">
              PROJECT COST
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              What Determines Your Project Cost?
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              The final project cost depends on the features, complexity,
              design and requirements of your business solution.
            </p>

          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {[
              "Number of Pages & Features",
              "UI/UX Design Requirements",
              "Custom Functionality",
              "Database & API Integration",
              "Admin Dashboard & User Roles",
              "E-Commerce & Payment Integration",
              "Data Analysis & Reporting Requirements",
              "SEO & Digital Marketing Requirements",
              "Third-Party Services & Integrations",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-md"
              >
                <HiOutlineCheckCircle className="text-2xl text-blue-600" />

                <h3 className="mt-4 font-bold text-gray-900">
                  {item}
                </h3>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-gray-950 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">

          <div className="text-center">

            <p className="font-semibold text-orange-400">
              PRICING FAQ
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Frequently Asked Questions
            </h2>

          </div>

          <div className="mt-12 space-y-5">

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-bold">
                Are these fixed prices?
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                These are starting prices. The final cost depends on
                your project requirements, features, design and
                development complexity.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-bold">
                Can you create a custom package?
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Yes. We can create a custom package based on your
                business requirements, project scope and budget.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-bold">
                Do you provide maintenance and support?
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Yes. Ongoing maintenance, updates, bug fixing and
                technical support can be provided according to
                the project requirements.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-bold">
                Do you provide data analysis and MIS services?
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Yes. We provide data analysis, MIS reporting,
                Excel-based reporting, business dashboards and
                data visualization solutions.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-bold">
                Can you build an e-commerce website?
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Yes. We can build basic, advanced and custom
                e-commerce solutions with product management,
                order management, payment integration and
                administrative features.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-bold">
                How do I get a project quotation?
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Contact us with your requirements. We will
                understand your needs and provide a suitable
                solution and quotation.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">

          <h2 className="text-3xl font-bold sm:text-4xl">
            Not Sure Which Service You Need?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Tell us what you want to build or improve and we'll
            help you choose the right solution for your business.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-7 py-3.5 font-bold text-white shadow-lg transition hover:bg-orange-600"
          >
            Get a Free Quote
            <HiOutlineArrowRight className="text-xl" />
          </Link>

        </div>
      </section>

    </main>
  );
};

export default Pricing;
