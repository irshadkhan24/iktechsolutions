
import logo1 from "../../assets/images/logo1.png";
import logo2 from "../../assets/images/logo2.png";
import logo3 from "../../assets/images/logo3.png";

const TrustedCompanies = () => {
  const companies = [
    {
      name: "Company Name 1",
      logo: logo1,
    },
    {
      name: "Company Name 2",
      logo: logo2,
    },
    {
      name: "Company Name 3",
      logo: logo3,
    },
  ];

  return (
    <section className="bg-white border-y border-slate-100 py-14">
      <div className="max-w-6xl mx-auto px-6">

        <p className="text-center text-sm text-gray-500 uppercase tracking-[0.25em] font-semibold mb-10">
          Experience & Professional Work
        </p>

        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">

          {companies.map((company) => (
            <div
              key={company.name}
              className="group flex h-24 w-64 items-center justify-center
              rounded-2xl border border-slate-200 bg-slate-50 p-6
              transition-all duration-300 hover:-translate-y-1
              hover:border-blue-200 hover:bg-white hover:shadow-lg"
            >
              <img
                src={company.logo}
                alt={`${company.name} logo`}
                title={company.name}
                className="max-h-14 max-w-full object-contain
                grayscale opacity-70 transition duration-300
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
