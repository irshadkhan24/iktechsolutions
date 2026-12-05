const TrustedCompanies = () => {
  const companies = [
    {
      name: "Company One",
      logo: "/images/companies/company-one.png",
    },
    {
      name: "Company Two",
      logo: "/images/companies/company-two.png",
    },
  ];

  return (
    <section className="py-14 bg-white border-y border-slate-100">
      <div className="max-w-6xl mx-auto px-6">

        <p className="text-center text-sm text-gray-500 uppercase tracking-[0.25em] font-semibold mb-10">
          Trusted by Businesses
        </p>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {companies.map((company) => (
            <div
              key={company.name}
              className="group flex h-20 min-w-[200px] items-center justify-center
              rounded-2xl border border-slate-200 bg-slate-50 px-8
              transition duration-300 hover:-translate-y-1 hover:bg-white
              hover:shadow-lg"
            >
              <img
                src={company.logo}
                alt={`${company.name} logo`}
                className="max-h-12 max-w-[160px] object-contain
                grayscale opacity-60 transition duration-300
                group-hover:grayscale-0 group-hover:opacity-100"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrustedCompanies;