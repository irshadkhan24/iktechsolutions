
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    question: "How long does it take to build a website?",
    answer:
      "Project timelines depend on the scope, number of pages and required features. A standard business website may take around 1–3 weeks, while custom web applications can take longer depending on complexity.",
  },
  {
    question: "Do you provide hosting and deployment?",
    answer:
      "Yes. We can help with domain configuration, hosting, SSL, deployment and production setup so your website is ready to go live.",
  },
  {
    question: "Can you build custom web applications?",
    answer:
      "Yes. We develop custom web applications using technologies such as React, Node.js, Express and MongoDB, based on your business requirements.",
  },
  {
    question: "Do you provide SEO services?",
    answer:
      "Yes. We can implement technical SEO, responsive structure, metadata, sitemap, clean URLs and other SEO best practices to improve search visibility.",
  },
  {
    question: "Do you provide website maintenance?",
    answer:
      "Yes. Maintenance services can include bug fixes, content updates, security updates, performance improvements and ongoing technical support.",
  },
  {
    question: "Can I request custom features?",
    answer:
      "Absolutely. Custom features can be discussed based on your business requirements, project scope and budget.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-blue-100/50 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-orange-100/50 blur-3xl"></div>

      <div className="relative mx-auto max-w-4xl px-6">

        {/* Heading */}
        <div className="text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-5 py-2">
            <span className="h-2 w-2 rounded-full bg-orange-500"></span>

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              FAQ
            </p>
          </div>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            Frequently Asked
            <span className="text-blue-600"> Questions</span>
          </h2>

          <div className="mx-auto mt-5 h-1.5 w-24 rounded-full bg-gradient-to-r from-blue-600 to-orange-500"></div>

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-slate-500">
            Everything you need to know before starting your project.
            Have more questions? We're here to help.
          </p>

        </div>

        {/* FAQ List */}
        <div className="mt-14 space-y-4">

          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`group overflow-hidden rounded-2xl border bg-white transition-all duration-300
                  ${
                    isOpen
                      ? "border-orange-300 shadow-lg shadow-orange-100/50"
                      : "border-slate-200 hover:border-blue-200 hover:shadow-md"
                  }`}
              >

                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between gap-6 p-6 text-left md:p-7"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >

                  <div className="flex items-center gap-4">

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-all duration-300
                        ${
                          isOpen
                            ? "bg-orange-500 text-white"
                            : "bg-blue-50 text-blue-600 group-hover:bg-orange-50 group-hover:text-orange-500"
                        }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-base font-semibold text-slate-900 transition-colors duration-300 group-hover:text-blue-700 md:text-lg">
                      {faq.question}
                    </span>

                  </div>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300
                      ${
                        isOpen
                          ? "rotate-180 bg-gradient-to-r from-blue-600 to-orange-500 text-white shadow-md"
                          : "bg-blue-50 text-blue-600 group-hover:bg-orange-100 group-hover:text-orange-600"
                      }`}
                  >
                    <FaChevronDown className="text-sm" />
                  </span>

                </button>

                {/* Answer */}
                <div
                  id={`faq-answer-${index}`}
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >

                  <div className="overflow-hidden">

                    <div className="px-6 pb-6 md:px-7 md:pb-7">

                      <div className="ml-0 border-l-[3px] border-orange-400 pl-5 md:ml-13">

                        <p className="leading-8 text-slate-600">
                          {faq.answer}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-lg shadow-blue-100/40 md:p-10">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-orange-500 text-white shadow-lg">
            <span className="text-2xl font-bold">?</span>
          </div>

          <h3 className="mt-5 text-2xl font-bold text-slate-900">
            Still Have Questions?
          </h3>

          <p className="mt-3 text-slate-500">
            Let's discuss your ideas and find the right digital solution for your business.
          </p>

          <a
            href="/contact"
            className="mt-7 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:bg-orange-500 hover:shadow-orange-200"
          >
            Talk to Us
            <span className="text-lg">→</span>
          </a>

        </div>

      </div>
    </section>
  );
};

export default FAQ;
