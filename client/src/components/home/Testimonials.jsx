const testimonials = [
  {
    name: "Client Name",
    role: "Business Owner",
    text: "IK Tech understood our requirements and delivered a clean, modern and professional website for our business.",
  },
  {
    name: "Client Name",
    role: "Startup Founder",
    text: "The development process was smooth and the team was responsive throughout the project.",
  },
  {
    name: "Client Name",
    role: "Business Owner",
    text: "We received a fast, responsive and professional website that works perfectly across devices.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Testimonials
          </p>

          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-slate-900">
            What Our Clients Say
          </h2>

          <p className="mt-5 text-slate-500">
            We focus on delivering quality digital experiences and building
            long-term relationships with our clients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 border border-slate-200
              shadow-sm transition duration-300
              hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="text-yellow-400 text-lg tracking-widest">
                ★★★★★
              </div>

              <p className="mt-6 text-slate-600 leading-7">
                "{testimonial.text}"
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100
                  flex items-center justify-center">
                  <span className="font-bold text-blue-600">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    {testimonial.name}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          Replace these placeholders with verified client testimonials.
        </p>

      </div>
    </section>
  );
};

export default Testimonials;