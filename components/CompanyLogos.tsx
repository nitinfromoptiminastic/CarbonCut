'use client';

export default function CompanyLogos() {
  // Company logos data (no fixed widths, just names)
  const companies = [
    { name: 'Godrej' },
    { name: 'Axis Bank' },
    { name: 'Reliance' },
    { name: 'Aditya Birla Group' },
    { name: 'Zepto' },
    { name: 'Credilio' },
    { name: 'Citroen' },
    { name: 'Mutual Fund' },
    { name: 'Jersey' },
  ];

  return (
    <section className="py-16 bg-slate-900 border-t border-slate-800 w-full">
      <div className="w-full">
        <div className="text-center mb-12 px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Trusted by leading organizations worldwide
          </h2>
        </div>

        {/* Scrolling logos container - Full width */}
        <div className="w-full overflow-hidden">
          <div className="flex animate-scroll">
            {/* First set of logos */}
            <div className="flex items-center space-x-12 md:space-x-16 whitespace-nowrap pr-12 md:pr-16">
              {companies.map((company, index) => (
                <div
                  key={`first-${index}`}
                  className="h-8 px-6 bg-slate-800 border border-slate-700 rounded flex items-center justify-center flex-shrink-0 hover:bg-slate-700 transition-colors"
                >
                  <span className="text-slate-300 font-medium text-sm whitespace-nowrap">
                    {company.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Second set for seamless infinite scrolling */}
            <div className="flex items-center space-x-12 md:space-x-16 whitespace-nowrap pr-12 md:pr-16">
              {companies.map((company, index) => (
                <div
                  key={`second-${index}`}
                  className="h-8 px-6 bg-slate-800 border border-slate-700 rounded flex items-center justify-center flex-shrink-0 hover:bg-slate-700 transition-colors"
                >
                  <span className="text-slate-300 font-medium text-sm whitespace-nowrap">
                    {company.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Third set for ultra-smooth scrolling */}
            <div className="flex items-center space-x-12 md:space-x-16 whitespace-nowrap pr-12 md:pr-16">
              {companies.map((company, index) => (
                <div
                  key={`third-${index}`}
                  className="h-8 px-6 bg-slate-800 border border-slate-700 rounded flex items-center justify-center flex-shrink-0 hover:bg-slate-700 transition-colors"
                >
                  <span className="text-slate-300 font-medium text-sm whitespace-nowrap">
                    {company.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Static grid for mobile/fallback */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center justify-items-center mt-8 md:hidden px-6">
          {companies.map((company, index) => (
            <div
              key={`static-${index}`}
              className="h-8 px-6 bg-slate-800 border border-slate-700 rounded flex items-center justify-center hover:bg-slate-700 transition-colors"
            >
              <span className="text-slate-300 font-medium text-sm whitespace-nowrap">
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
