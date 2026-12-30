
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

const serviceCategories = [
  {
    title: "Web Development",
    description:
      "Modern, responsive and scalable websites and web applications built to grow your business.",
    icon: HiOutlineCodeBracket,
    services: [
      {
        name: "Basic Website Development",
        price: "₹4,999+",
        type: "One-time",
        description:
          "Affordable and professional websites for small businesses, shops and individuals.",
        features: [
          "Up to 3 Pages",
          "Simple & Clean Website Design",
          "Mobile Responsive Layout",
          "Contact Form Integration",
          "WhatsApp Integration",
          "Basic SEO Setup",
          "Website Deployment",
        ],
      },
      {
        name: "Modern Website Development",
        price: "₹11,999+",
        type: "One-time",
        description:
          "Professional and modern business websites designed to establish a strong online presence.",
        features: [
          "Up to 5 Pages",
          "Premium UI/UX Design",
          "Fully Responsive Layout",
          "Smooth Animations & Interactions",
          "Contact Form & WhatsApp Integration",
          "Google Maps Integration",
          "Basic On-Page SEO",
          "Speed Optimization",
          "Website Deployment",
        ],
      },
      {
        name: "MERN Stack Development",
        price: "₹19,999+",
        type: "One-time",
        popular: true,
        description:
          "Dynamic and scalable web applications developed using MongoDB, Express.js, React.js and Node.js.",
        features: [
          "React.js Frontend",
          "Node.js & Express.js Backend",
          "MongoDB Database",
          "REST API Integration",
          "User Authentication",
          "Admin Dashboard",
          "Responsive Design",
          "Deployment & Setup",
        ],
      },
      {
        name: "Custom Web Applications",
        price: "₹24,999+",
        type: "One-time",
        description:
          "Custom-built web applications designed around your business requirements and workflows.",
        features: [
          "Custom Application Development",
          "Frontend & Backend Development",
          "Database Integration",
          "API Development",
          "Authentication & Authorization",
          "Admin Panel",
          "Custom Business Workflows",
          "Deployment & Setup",
        ],
      },
    ],
  },
  {
    title: "Data Analytics & MIS",
    description:
      "Transform your business data into meaningful reports, dashboards and actionable insights.",
    icon: HiOutlineChartBar,
    services: [
      {
        name: "Data Analysis",
        price: "₹3,999+",
        type: "Project-based",
        description:
          "Organize, clean and analyze business data to identify useful trends and insights.",
        features: [
          "Data Cleaning",
          "Data Organization",
          "Excel Analysis",
          "Data Validation",
          "Trend Analysis",
          "Summary Reports",
        ],
      },
      {
        name: "MIS & Business Reporting",
        price: "₹2,999+",
        type: "Project-based",
        popular: true,
        description:
          "Structured MIS reports that help businesses monitor daily operations and performance.",
        features: [
          "Daily / Monthly MIS Reports",
          "Excel Formulas",
          "VLOOKUP & XLOOKUP",
          "Pivot Tables",
          "Automated Reporting",
          "Data Reconciliation",
          "Performance Summary",
        ],
      },
      {
        name: "Dashboards & Data Visualization",
        price: "₹5,999+",
        type: "Project-based",
        description:
          "Interactive dashboards that present important business information in an easy-to-understand format.",
        features: [
          "Interactive Dashboards",
          "KPI Tracking",
          "Data Visualization",
          "Charts & Graphs",
          "Performance Reports",
          "Business Insights",
        ],
      },
    ],
  },
  {
    title: "E-Commerce Development",
    description:
      "Build a professional online store with product management and smooth shopping experiences.",
    icon: HiOutlineShoppingCart,
    services: [
      {
        name: "Basic E-Commerce",
        price: "₹14,999+",
        type: "One-time",
        description:
          "A professional online store with essential shopping and product browsing features.",
        features: [
          "Responsive E-Commerce Website",
          "Product Listing",
          "Product Categories",
          "Shopping Cart",
          "Contact / WhatsApp Integration",
          "Basic Admin Management",
          "Deployment",
        ],
      },
      {
        name: "Advanced E-Commerce",
        price: "₹24,999+",
        type: "One-time",
        popular: true,
        description:
          "A feature-rich online shopping platform with customer accounts and order management.",
        features: [
          "Everything in Basic",
          "User Registration & Login",
          "Order Management",
          "Payment Gateway Integration",
          "Product Management",
          "Admin Dashboard",
          "Order Tracking",
        ],
      },
      {
        name: "Custom E-Commerce",
        price: "₹39,999+",
        type: "One-time",
        description:
          "A customized e-commerce solution with advanced functionality based on your business model.",
        features: [
          "Custom Store Development",
          "Advanced Product Management",
          "Secure Authentication",
          "Payment Integration",
          "Inventory Management",
          "Advanced Admin Panel",
          "Custom Business Features",
        ],
      },
    ],
  },
  {
    title: "UI/UX Design",
    description:
      "Create attractive, user-friendly and consistent digital experiences for your customers.",
    icon: HiOutlinePaintBrush,
    services: [
      {
        name: "Landing Page UI",
        price: "₹2,999+",
        type: "One-time",
        description:
          "A modern landing page design focused on presenting your services and generating enquiries.",
        features: [
          "Modern Landing Page",
          "Custom Layout",
          "Responsive Design",
          "Color & Typography",
          "Call-to-Action Sections",
          "User-Friendly Design",
        ],
      },
      {
        name: "Website UI/UX",
        price: "₹5,999+",
        type: "One-time",
        popular: true,
        description:
          "Complete website design focused on usability, visual consistency and customer experience.",
        features: [
          "Complete Website Design",
          "Modern UI Components",
          "Responsive Layout",
          "Consistent Typography",
          "User-Friendly Navigation",
          "Multiple Page Designs",
        ],
      },
      {
        name: "Web Application UI/UX",
        price: "₹9,999+",
        type: "One-time",
        description:
          "Professional application interfaces for dashboards, portals and business management systems.",
        features: [
          "Dashboard UI Design",
          "Application Layout",
          "Data Table Design",
          "Forms & Components",
          "Navigation Design",
          "Responsive Interface",
        ],
      },
    ],
  },
  {
    title: "SEO & Digital Marketing",
    description:
      "Improve your online visibility and help potential customers discover your business.",
    icon: HiOutlineMagnifyingGlass,
    services: [
      {
        name: "Basic SEO",
        price: "₹2,999+",
        type: "Per month",
        description:
          "Essential SEO improvements to help your website become more search-engine friendly.",
        features: [
          "Website SEO Audit",
          "Basic Keyword Research",
          "On-Page SEO",
          "Meta Title & Description",
          "Image Optimization",
          "Basic SEO Reporting",
        ],
      },
      {
        name: "Local SEO",
        price: "₹3,999+",
        type: "Per month",
        popular: true,
        description:
          "Improve your business visibility in local searches and help nearby customers find you.",
        features: [
          "Google Business Profile Optimization",
          "Local Keyword Research",
          "Local SEO Setup",
          "Business Information Optimization",
          "Local Visibility Improvement",
          "Performance Reporting",
        ],
      },
      {
        name: "SEO + Digital Marketing",
        price: "₹7,999+",
        type: "Per month",
        description:
          "A combined digital growth solution covering search optimization and online marketing.",
        features: [
          "Complete SEO Strategy",
          "Keyword Research",
          "On-Page SEO",
          "Content Optimization",
          "Social Media Support",
          "Digital Marketing Strategy",
          "Monthly Performance Reports",
        ],
      },
    ],
  },
];

const costFactors = [
  {
    title: "Project Complexity",
    description:
      "The number of features, integrations and technical requirements affects the overall project cost.",
  },
  {
    title: "Design Requirements",
    description:
      "Custom UI/UX, animations and unique layouts may require additional design and development effort.",
  },
  {
    title: "Functionality",
    description:
      "Advanced features such as authentication, dashboards, payment gateways and APIs influence pricing.",
  },
  {
    title: "Timeline & Support",
    description:
      "Project deadlines, maintenance requirements and ongoing support are considered while preparing a quote.",
  },
];

const faqs = [
  {
    question: "How much does a website cost?",
    answer:
      "Our website development services start from ₹4,999 for a basic website. Modern websites and custom web applications are priced according to their features and requirements.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "The timeline depends on project size and complexity. A basic website may take 5–7 working days, while larger web applications require additional development time.",
  },
  {
    question: "Do you provide custom pricing?",
    answer:
      "Yes. We provide customized quotations based on your project requirements, features, technology and expected timeline.",
  },
  {
    question: "Do you provide website maintenance?",
    answer:
      "Yes. Website maintenance and support can be discussed based on your website requirements and ongoing support needs.",
  },
  {
    question: "Can I request additional features later?",
    answer:
      "Yes. Additional features and improvements can be planned and implemented according to your business requirements.",
  },
  {
    question: "How can I get a project quotation?",
    answer:
      "You can contact us through our Contact page and share your project details. We will review your requirements and provide a suitable quotation.",
  },
];

const Pricing = () => {
  return (
    <div className="overflow-hidden bg-white">

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-4 py-24 text-white sm:py-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-4xl text-center"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-5 py-2 text-sm font-semibold text-blue-200">
            <HiOutlineSparkles />
            Transparent & Flexible Pricing
          </span>

          <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Simple Pricing for
            <span className="block text-blue-400">
              Powerful Digital Solutions
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Explore our services and choose the right solution for your
            business. We offer flexible pricing based on your goals,
            requirements and project scope.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Get a Free Quote
              <HiOutlineArrowRight />
            </Link>

            <Link
              to="/services"
              className="rounded-lg border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Explore Services
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Pricing Categories */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Our Pricing Plans
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Services & Pricing
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Choose from our range of digital services. Every project is
              different, so final pricing may vary depending on your
              requirements.
            </p>
          </motion.div>

          <div className="space-y-24">
            {serviceCategories.map((category, categoryIndex) => {
              const CategoryIcon = category.icon;

              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.1 }}
                  transition={{ duration: 0.6 }}
                  className="mb-24"
                >
                  {/* Category Heading */}
                  <div className="mb-10 flex flex-col items-center text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl text-blue-600">
                      <CategoryIcon />
                    </div>

                    <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                      Category 0{categoryIndex + 1}
                    </span>

                    <h3 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                      {category.title}
                    </h3>

                    <p className="mt-3 max-w-2xl leading-7 text-slate-600">
                      {category.description}
                    </p>
                  </div>

                  {/* Service Cards */}
                  <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {category.services.map((service, index) => (
                      <motion.div
                        key={service.name}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.1 }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.1,
                        }}
                        whileHover={{ y: -8 }}
                        className={`relative flex flex-col rounded-2xl border bg-white p-7 shadow-sm transition-shadow hover:shadow-xl ${
                          service.popular
                            ? "border-blue-500 shadow-lg"
                            : "border-slate-200"
                        }`}
                      >
                        {service.popular && (
                          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-5 py-1.5 text-xs font-bold text-white shadow-md">
                            MOST POPULAR
                          </span>
                        )}

                        <div className="mb-5">
                          <h4 className="text-xl font-bold text-slate-900">
                            {service.name}
                          </h4>

                          <p className="mt-3 min-h-20 text-sm leading-7 text-slate-600">
                            {service.description}
                          </p>
                        </div>

                        <div className="mb-6 border-b border-slate-100 pb-6">
                          <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-extrabold text-blue-700">
                              {service.price}
                            </span>
                          </div>

                          <span className="mt-1 block text-sm text-slate-500">
                            {service.type}
                          </span>
                        </div>

                        <div className="flex-1">
                          <h5 className="mb-4 font-semibold text-slate-900">
                            What's Included:
                          </h5>

                          <ul className="space-y-3">
                            {service.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-3 text-sm text-slate-600"
                              >
                                <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-lg text-green-500" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Link
                          to="/contact"
                          className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-blue-600"
                        >
                          Get Started
                          <HiOutlineArrowRight />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Custom Pricing */}
      <section className="bg-slate-50 px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-blue-700 to-blue-900 px-7 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16"
        >
          <HiOutlineSparkles className="mx-auto mb-5 text-5xl text-blue-200" />

          <h2 className="text-3xl font-bold sm:text-4xl">
            Need a Custom Solution?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Have a unique idea or specific business requirement? Let's discuss
            your project and create a solution that fits your goals and budget.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 font-bold text-blue-700 transition hover:bg-blue-50"
          >
            Discuss Your Project
            <HiOutlineArrowRight />
          </Link>
        </motion.div>
      </section>

      {/* Cost Factors */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-14 max-w-3xl text-center"
          >
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Project Estimation
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              What Determines Your Project Cost?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              We consider several factors before preparing a project
              quotation, ensuring that the solution matches your actual needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {costFactors.map((factor, index) => (
              <motion.div
                key={factor.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.08,
                }}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl font-bold text-blue-600">
                  0{index + 1}
                </div>

                <h3 className="mb-3 text-lg font-bold text-slate-900">
                  {factor.title}
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  {factor.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-slate-950 px-4 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-4xl">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <span className="text-sm font-bold uppercase tracking-widest text-blue-400">
              FAQs
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              Find answers to common questions about our services, pricing
              and project process.
            </p>
          </motion.div>

          <div className="space-y-5">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 2) * 0.08,
                }}
                className="rounded-xl border border-slate-700 bg-slate-900 p-6 transition hover:border-blue-500 sm:p-7"
              >
                <h3 className="mb-3 flex items-start gap-3 text-lg font-semibold text-white">
                  <span className="text-blue-400">Q.</span>
                  {faq.question}
                </h3>

                <p className="pl-7 leading-8 text-slate-400">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-600 px-4 py-20 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to Start Your Project?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Let's turn your ideas into powerful digital solutions. Contact us
            today to discuss your requirements and get a project quotation.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
          >
            Contact Us Today
            <HiOutlineArrowRight />
          </Link>
        </motion.div>
      </section>

    </div>
  );
};

export default Pricing;
