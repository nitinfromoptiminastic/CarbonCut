export default function FeaturesSection() {
  const features = [
    {
      title: 'Carbon Intelligence Platform.',
      subtitle: 'Monitor and reduce emissions in real-time.',
      description: 'Advanced analytics to track, measure and optimize your carbon footprint across all operations.',
      bgColor: 'bg-slate-800/50 border-blue-500/20',
      iconColor: 'text-blue-400',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ) 
    },
    {
      title: 'AI-Powered Optimization.',
      subtitle: 'Smart algorithms for sustainable operations.',
      description: 'Machine learning models that automatically optimize energy usage and reduce waste.',
      bgColor: 'bg-slate-800/50 border-emerald-500/20',
      iconColor: 'text-emerald-400',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: 'Net-Zero Acceleration.',
      subtitle: 'Fast-track your journey to carbon neutrality.',
      description: 'Comprehensive strategies and tools to achieve net-zero emissions faster than ever.',
      bgColor: 'bg-slate-800/50 border-purple-500/20',
      iconColor: 'text-purple-400',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      title: 'Industry Recognition.',
      subtitle: 'Leading the transformation towards sustainable business.',
      description: 'Award-winning platform trusted by Fortune 500 companies for carbon management.',
      bgColor: 'bg-slate-800/50 border-amber-500/20',
      iconColor: 'text-amber-400',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-20 bg-slate-900">
      <div className="container-custom">
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${feature.bgColor} backdrop-blur-sm rounded-2xl p-8 border hover:scale-105 transition-all duration-300 hover:border-opacity-40`}
            >
              <div className="flex items-start space-x-4">
                <div className={`${feature.iconColor} flex-shrink-0 mt-1`}>
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <h4 className="text-lg font-medium text-slate-300 mb-3">
                    {feature.subtitle}
                  </h4>
                  <p className="text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            See how CarbonCut can accelerate your net-zero journey.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <div className="text-center p-6 border border-slate-700 bg-slate-800/30 rounded-lg hover:border-blue-500/50 transition-all cursor-pointer flex-1 hover:scale-105">
              <h3 className="font-semibold text-white mb-2">Brands & Agencies</h3>
              <div className="w-12 h-12 bg-blue-500/20 rounded-full mx-auto border border-blue-500/30"></div>
            </div>
            <div className="text-center p-6 border border-slate-700 bg-slate-800/30 rounded-lg hover:border-emerald-500/50 transition-all cursor-pointer flex-1 hover:scale-105">
              <h3 className="font-semibold text-white mb-2">Publishers</h3>
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full mx-auto border border-emerald-500/30"></div>
            </div>
            <div className="text-center p-6 border border-slate-700 bg-slate-800/30 rounded-lg hover:border-purple-500/50 transition-all cursor-pointer flex-1 hover:scale-105">
              <h3 className="font-semibold text-white mb-2">Tech Platforms</h3>
              <div className="w-12 h-12 bg-purple-500/20 rounded-full mx-auto border border-purple-500/30"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
