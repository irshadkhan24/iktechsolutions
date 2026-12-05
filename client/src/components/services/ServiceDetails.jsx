import ScrollReveal from "../common/ScrollReveal";
import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import {
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineDevicePhoneMobile,
  HiOutlineMagnifyingGlass,
  HiOutlineBolt,
  HiOutlineShieldCheck,
  HiOutlineCodeBracket,
  HiOutlineWrenchScrewdriver,
  HiOutlineShoppingCart,
  HiOutlineChartBar,
} from "react-icons/hi2";

const services = {
  "web-development-data-solutions": {
    title: "Web Development & Data Analytics",

    subtitle:
      "Web Solutions & Data Insights That Help Your Business Grow",

    description:
      "We design and develop modern websites, scalable web applications and data-driven business solutions that help businesses improve their online presence, automate processes, understand their data and make better business decisions.",

    features: [
      {
        icon: HiOutlineDevicePhoneMobile,
        title: "Modern Website Development",
        description:
          "We build responsive, fast and professional websites that work smoothly across mobile, tablet and desktop devices.",
      },

      {
        icon: HiOutlineCodeBracket,
        title: "MERN Stack Development",
        description:
          "We develop powerful and scalable full-stack web applications using MongoDB, Express.js, React.js and Node.js.",
      },

      {
        icon: HiOutlineBolt,
        title: "Custom Web Applications",
        description:
          "We create custom web applications designed around your business processes, requirements and workflows.",
      },

      {
        icon: HiOutlineChartBar,
        title: "Data Analysis & Insights",
        description:
          "We analyze business data to identify trends, patterns and useful insights that support better business decisions.",
      },

      {
        icon: HiOutlineMagnifyingGlass,
        title: "MIS & Business Reporting",
        description:
          "We create structured MIS and business reports that make important operational and performance data easier to understand.",
      },

      {
        icon: HiOutlineWrenchScrewdriver,
        title: "Dashboards & Data Visualization",
        description:
          "We create clear dashboards and data visualizations that help businesses monitor important information and performance.",
      },
    ],

    websiteTypes: [
      "Business Websites",
      "Corporate Websites",
      "Portfolio Websites",
      "Landing Pages",
      "MERN Web Applications",
      "Custom Web Applications",
      "Admin Dashboards",
      "Business Management Systems",
      "Data Analysis & Insights",
      "MIS & Business Reports",
      "Data Visualization Dashboards",
      "Business Performance Reports",
    ],

    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "JWT Authentication",
      "Microsoft Excel",
      "Pivot Tables",
      "VLOOKUP / HLOOKUP",
      "Git & GitHub",
    ],

    process: [
      {
        number: "01",
        title: "Requirement Discussion",
        description:
          "We understand your business, requirements, goals and the type of website, application or data solution you need.",
      },

      {
        number: "02",
        title: "Planning & Architecture",
        description:
          "We plan the website or application structure, database, features, user roles, reporting requirements and technical architecture.",
      },

      {
        number: "03",
        title: "Design & Development",
        description:
          "We design and develop the frontend, backend, APIs, database, dashboards and required business functionality.",
      },

      {
        number: "04",
        title: "Data Analysis & Reporting",
        description:
          "We organize, analyze and visualize business data to create useful reports, dashboards and actionable business insights.",
      },

      {
        number: "05",
        title: "Testing & Deployment",
        description:
          "We test functionality, responsiveness, security and performance before deploying the final solution.",
      },

      {
        number: "06",
        title: "Support & Maintenance",
        description:
          "We provide updates, improvements, bug fixes, reporting changes and ongoing technical support after deployment.",
      },
    ],
  },
  "website-development": {
    title: "Modern Website Development",
    subtitle: "Professional Websites Built for Your Business",
    description:
      "We build modern, responsive and professional websites that help businesses create a strong online presence and provide an excellent experience across all devices.",

    features: [
      {
        icon: HiOutlineDevicePhoneMobile,
        title: "Responsive Design",
        description:
          "Websites that work smoothly across mobile, tablet and desktop devices.",
      },
      {
        icon: HiOutlineBolt,
        title: "Fast Performance",
        description:
          "Optimized websites designed to load quickly and provide a smooth user experience.",
      },
      {
        icon: HiOutlineMagnifyingGlass,
        title: "SEO Friendly",
        description:
          "Clean and SEO-friendly website structure to improve search visibility.",
      },
      {
        icon: HiOutlineShieldCheck,
        title: "Secure & Reliable",
        description:
          "We follow reliable development practices to build secure and stable websites.",
      },
    ],

    websiteTypes: [
      "Business Websites",
      "Corporate Websites",
      "Service-Based Websites",
      "Portfolio Websites",
      "Landing Pages",
      "Professional Company Websites",
    ],

    technologies: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Git & GitHub",
    ],

    process: [
      {
        number: "01",
        title: "Requirement Discussion",
        description:
          "We understand your business, goals and website requirements.",
      },
      {
        number: "02",
        title: "Planning & UI Design",
        description:
          "We plan the website structure and create a clean user interface.",
      },
      {
        number: "03",
        title: "Website Development",
        description:
          "We develop the website with responsive and modern technologies.",
      },
      {
        number: "04",
        title: "Testing",
        description:
          "We test responsiveness, performance, forms and overall functionality.",
      },
      {
        number: "05",
        title: "Deployment",
        description:
          "We deploy the website and configure hosting, domain and required settings.",
      },
      {
        number: "06",
        title: "Support",
        description:
          "We provide technical support, updates and improvements after launch.",
      },
    ],
  },

  "mern-stack-development": {
    title: "MERN Stack Development",
    subtitle: "Scalable Full-Stack Web Applications",
    description:
      "We develop powerful and scalable full-stack web applications using MongoDB, Express.js, React.js and Node.js according to your business requirements.",

    features: [
      {
        icon: HiOutlineCodeBracket,
        title: "Full-Stack Development",
        description:
          "Complete frontend and backend web applications built using the MERN stack.",
      },
      {
        icon: HiOutlineShieldCheck,
        title: "Secure Authentication",
        description:
          "Secure authentication and role-based access systems for business applications.",
      },
      {
        icon: HiOutlineBolt,
        title: "Scalable Architecture",
        description:
          "Applications designed with scalable and maintainable architecture.",
      },
      {
        icon: HiOutlineWrenchScrewdriver,
        title: "API Development",
        description:
          "REST APIs for communication between frontend, backend and database systems.",
      },
    ],

    websiteTypes: [
      "Admin Dashboards",
      "Business Management Systems",
      "CRM Applications",
      "Construction Management Systems",
      "Inventory Management Systems",
      "Custom Business Applications",
    ],

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "REST APIs",
      "JWT Authentication",
      "Git & GitHub",
    ],

    process: [
      {
        number: "01",
        title: "Requirement Analysis",
        description:
          "We understand your business workflow, users and application requirements.",
      },
      {
        number: "02",
        title: "System Planning",
        description:
          "We plan the application architecture, database structure and user flow.",
      },
      {
        number: "03",
        title: "Development",
        description:
          "We develop the frontend, backend APIs and database functionality.",
      },
      {
        number: "04",
        title: "Testing",
        description:
          "We test functionality, security, responsiveness and application performance.",
      },
      {
        number: "05",
        title: "Deployment",
        description:
          "We deploy the application and configure hosting, database and environment settings.",
      },
      {
        number: "06",
        title: "Support & Maintenance",
        description:
          "We provide technical support, bug fixing and future improvements.",
      },
    ],
  },

  "custom-web-applications": {
    title: "Custom Web Applications",
    subtitle: "Business Applications Designed Around Your Workflow",
    description:
      "We create custom web applications designed around your business processes, requirements and workflows to improve efficiency and simplify daily operations.",

    features: [
      {
        icon: HiOutlineCodeBracket,
        title: "Custom Development",
        description:
          "Applications are developed according to your specific business requirements.",
      },
      {
        icon: HiOutlineDevicePhoneMobile,
        title: "Responsive Applications",
        description:
          "Applications designed to work smoothly across desktop, tablet and mobile devices.",
      },
      {
        icon: HiOutlineShieldCheck,
        title: "Secure Access",
        description:
          "Authentication, authorization and role-based access can be implemented according to your requirements.",
      },
      {
        icon: HiOutlineBolt,
        title: "Business Automation",
        description:
          "Digital solutions that help simplify repetitive tasks and improve business workflows.",
      },
    ],

    websiteTypes: [
      "Business Management Systems",
      "Admin Dashboards",
      "MIS Applications",
      "Reporting Systems",
      "Project Management Systems",
      "Custom Internal Tools",
    ],

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "REST APIs",
      "JWT Authentication",
      "Git & GitHub",
    ],

    process: [
      {
        number: "01",
        title: "Requirement Discussion",
        description:
          "We understand your existing workflow, problems and business requirements.",
      },
      {
        number: "02",
        title: "System Planning",
        description:
          "We plan the application structure, modules, database and user roles.",
      },
      {
        number: "03",
        title: "Application Development",
        description:
          "We develop the required frontend, backend and database functionality.",
      },
      {
        number: "04",
        title: "Testing",
        description:
          "We test all modules, user roles, forms, reports and application functionality.",
      },
      {
        number: "05",
        title: "Deployment",
        description:
          "We deploy the application and configure the required hosting and database environment.",
      },
      {
        number: "06",
        title: "Support & Improvements",
        description:
          "We provide bug fixing, updates and improvements as your business grows.",
      },
    ],
  },

  "e-commerce-development": {
    title: "E-Commerce Development",
    subtitle: "Powerful Online Stores Built to Grow Your Business",
    description:
      "We build modern, secure and user-friendly e-commerce websites that help businesses sell products online, manage orders and provide a smooth shopping experience to customers.",

    features: [
      {
        icon: HiOutlineShoppingCart,
        title: "Online Store Development",
        description:
          "We create professional online stores with clean design, easy navigation and a smooth shopping experience.",
      },
      {
        icon: HiOutlineDevicePhoneMobile,
        title: "Responsive Shopping Experience",
        description:
          "Your online store works smoothly across mobile, tablet and desktop devices.",
      },
      {
        icon: HiOutlineShieldCheck,
        title: "Secure & Reliable",
        description:
          "We follow secure development practices to protect customer information, orders and business data.",
      },
      {
        icon: HiOutlineBolt,
        title: "Fast Performance",
        description:
          "Optimized development practices help your store load quickly and provide a better customer experience.",
      },
      {
        icon: HiOutlineCodeBracket,
        title: "Custom Features",
        description:
          "We develop custom features according to your products, business model and specific requirements.",
      },
      {
        icon: HiOutlineWrenchScrewdriver,
        title: "Maintenance & Support",
        description:
          "Get ongoing technical support, updates, improvements and bug fixing for your online store.",
      },
    ],

    websiteTypes: [
      "Business E-Commerce Stores",
      "Product-Based Online Stores",
      "Multi-Category Stores",
      "B2B E-Commerce Platforms",
      "B2C Online Stores",
      "Service Booking Platforms",
      "Custom Shopping Platforms",
      "Online Catalog Websites",
    ],

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "REST APIs",
      "JWT Authentication",
      "Git & GitHub",
    ],

    process: [
      {
        number: "01",
        title: "Requirement Discussion",
        description:
          "We understand your products, customers, business model and e-commerce requirements.",
      },
      {
        number: "02",
        title: "Planning & UI Design",
        description:
          "We plan the store structure, product categories, customer journey and create a clean user interface.",
      },
      {
        number: "03",
        title: "Store Development",
        description:
          "We develop the storefront, product management, cart, checkout and required business features.",
      },
      {
        number: "04",
        title: "Testing",
        description:
          "We test products, cart, checkout, forms, responsiveness, security and overall performance.",
      },
      {
        number: "05",
        title: "Deployment",
        description:
          "We deploy your online store and configure hosting, database, domain and required environment settings.",
      },
      {
        number: "06",
        title: "Support & Maintenance",
        description:
          "We provide updates, improvements, bug fixes and technical support after launch.",
      },
    ],
  },

  "ui-ux-design": {
    title: "UI/UX Design",
    subtitle: "Beautiful & User-Friendly Digital Experiences",
    description:
      "We design modern, intuitive and user-friendly interfaces that create better digital experiences, improve usability and help businesses build a strong and professional online presence.",

    features: [
      {
        icon: HiOutlineDevicePhoneMobile,
        title: "Responsive Design",
        description:
          "We create responsive interfaces that provide a smooth experience across mobile, tablet and desktop devices.",
      },
      {
        icon: HiOutlineMagnifyingGlass,
        title: "User-Centered Design",
        description:
          "We focus on user needs, behavior and usability to create simple and effective digital experiences.",
      },
      {
        icon: HiOutlineBolt,
        title: "Modern & Clean UI",
        description:
          "Modern layouts, clean visual design and intuitive interfaces that make your digital product easy to use.",
      },
      {
        icon: HiOutlineCodeBracket,
        title: "Web & Application Design",
        description:
          "We design interfaces for websites, web applications, dashboards and custom business applications.",
      },
      {
        icon: HiOutlineShieldCheck,
        title: "Consistent Design System",
        description:
          "We maintain consistent colors, typography, spacing and components across your digital product.",
      },
      {
        icon: HiOutlineWrenchScrewdriver,
        title: "Design Improvements",
        description:
          "We improve existing interfaces by identifying usability issues and creating a better user experience.",
      },
    ],

    websiteTypes: [
      "Business Website UI/UX",
      "Corporate Website Design",
      "Web Application UI/UX",
      "Admin Dashboard Design",
      "Mobile Responsive Design",
      "E-Commerce UI/UX",
      "SaaS Application Design",
      "Custom Business Software UI",
    ],

    technologies: [
      "Figma",
      "Adobe XD",
      "React.js",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
    ],

    process: [
      {
        number: "01",
        title: "Requirement Discussion",
        description:
          "We understand your business, target users, goals and design requirements.",
      },
      {
        number: "02",
        title: "Research & Planning",
        description:
          "We study your requirements and plan the user journey, structure and overall design direction.",
      },
      {
        number: "03",
        title: "Wireframing",
        description:
          "We create wireframes to plan the layout, content structure and user flow before visual design.",
      },
      {
        number: "04",
        title: "UI Design",
        description:
          "We create a modern visual interface with colors, typography, components and responsive layouts.",
      },
      {
        number: "05",
        title: "Development Handoff",
        description:
          "We prepare the final design and provide the required specifications and assets for development.",
      },
      {
        number: "06",
        title: "Improvements & Support",
        description:
          "We refine the design based on feedback and provide ongoing design improvements when required.",
      },
    ],
  },
  "seo-digital-marketing": {
    title: "SEO & Digital Marketing",
    subtitle: "Grow Your Online Visibility & Reach More Customers",
    description:
      "We help businesses improve their online visibility, reach the right audience and generate more opportunities through SEO, local search optimization, Google Business Profile management, content strategy and digital marketing.",

    features: [
      {
        icon: HiOutlineMagnifyingGlass,
        title: "Keyword Research & Strategy",
        description:
          "We research relevant keywords, search terms and business opportunities to understand what your potential customers are searching for and create an effective SEO strategy.",
      },
      {
        icon: HiOutlineArrowRight,
        title: "On-Page SEO",
        description:
          "We optimize page titles, meta descriptions, headings, content, URLs and internal linking to improve search visibility.",
      },
      {
        icon: HiOutlineBolt,
        title: "Technical SEO",
        description:
          "We improve website structure, performance, mobile responsiveness, crawlability and other technical factors that support SEO.",
      },
      {
        icon: HiOutlineMagnifyingGlass,
        title: "Local SEO",
        description:
          "We help local businesses improve their visibility in Google Search and Google Maps and reach customers in their target area.",
      },
      {
        icon: HiOutlineShieldCheck,
        title: "Google Business Profile",
        description:
          "We help optimize your Google Business Profile with accurate business information, services, photos, posts and local SEO improvements.",
      },
      {
        icon: HiOutlineChartBar,
        title: "SEO Tracking & Reporting",
        description:
          "We monitor search performance, keyword visibility, traffic and important SEO metrics through regular reporting and analysis.",
      },
    ],

    websiteTypes: [
      "Local Business SEO",
      "Google Maps Optimization",
      "Google Business Profile Optimization",
      "On-Page SEO",
      "Technical SEO",
      "Local Citation & Directory Optimization",
      "Content & Keyword Strategy",
      "SEO Audit & Recommendations",
    ],

    technologies: [
      "Google Search Console",
      "Google Analytics",
      "Google Business Profile",
      "Google Keyword Planner",
      "Google Maps",
      "Google Search",
      "GA4",
      "SEO Tools & Analytics",
    ],

    process: [
      {
        number: "01",
        title: "SEO Audit & Analysis",
        description:
          "We analyze your website, current search visibility, technical SEO, content, competitors and online presence.",
      },
      {
        number: "02",
        title: "Keyword Research",
        description:
          "We identify relevant keywords and search opportunities based on your business, services, location and target customers.",
      },
      {
        number: "03",
        title: "On-Page & Technical SEO",
        description:
          "We optimize website content, headings, metadata, URLs, internal links, performance, mobile experience and technical SEO factors.",
      },
      {
        number: "04",
        title: "Local SEO & GBP",
        description:
          "We optimize your Google Business Profile and local search presence to improve visibility on Google Search and Maps.",
      },
      {
        number: "05",
        title: "Content & Digital Marketing",
        description:
          "We plan useful content and digital marketing activities that help attract relevant users and build your online presence.",
      },
      {
        number: "06",
        title: "Monitoring & Reporting",
        description:
          "We monitor rankings, traffic, search performance and important metrics and provide insights for continuous improvement.",
      },
    ],
  },

};




const ServiceDetails = () => {
  const { serviceSlug } = useParams();

  const service = services[serviceSlug] || services["website-development"];

  return (
    <main className="bg-white text-gray-900">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-orange-50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
              IK Tech Services
            </div>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>

            <h2 className="mt-5 text-2xl font-bold text-orange-500 sm:text-3xl">
              {service.subtitle}
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
              {service.description}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg transition hover:bg-orange-500"
              >
                Get a Free Quote
                <HiOutlineArrowRight className="text-xl" />
              </Link>

              <Link
                to="/portfolio"
                className="rounded-xl border border-gray-300 bg-white px-6 py-3.5 font-semibold transition hover:border-orange-500 hover:text-orange-500"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold text-blue-600">WHAT YOU GET</p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Everything Your Digital Solution Needs
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              We focus on building secure, scalable and reliable digital
              solutions that support your business requirements.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl text-blue-600">
                    <Icon />
                  </div>

                  <h3 className="text-xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TYPES OF WEBSITES */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-semibold text-orange-500">
                WHAT WE BUILD
              </p>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Solutions For Different Business Needs
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                From small business websites to professional corporate
                websites, we create solutions according to your business
                requirements.
              </p>

              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-orange-500"
              >
                Discuss Your Project
                <HiOutlineArrowRight />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {service.websiteTypes.map((type, index) => (
                <motion.div
                  key={type}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 2) * 0.1,
                  }}
                  className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <HiOutlineCheckCircle className="shrink-0 text-xl text-orange-500" />

                  <span className="font-medium">{type}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-gray-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold text-orange-400">
              OUR PROCESS
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              How We Work
            </h2>

            <p className="mt-5 leading-8 text-gray-400">
              A simple and transparent process from planning to launch.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.process.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="rounded-2xl border border-white/10 bg-white/5 p-7"
              >
                <span className="text-3xl font-extrabold text-orange-400">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-400">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <p className="font-semibold text-blue-600">
            TECHNOLOGIES
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Built With Modern Technology
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
            We use modern and reliable technologies to build fast,
            maintainable and scalable websites.
          </p>

          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-4">
            {service.technologies.map((technology, index) => (
              <motion.span
                key={technology}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 4) * 0.08,
                }}
                className="rounded-full border border-gray-200 bg-gray-50 px-6 py-3 font-semibold text-gray-700 transition hover:border-orange-400 hover:text-orange-500"
              >
                {technology}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready To Build Your Digital Solution?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Tell us about your business and requirements. Let's build
            a professional digital presence for your business.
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

export default ServiceDetails;