export default function LandingPage() {
  return (
    <div className="bg-white text-gray-900 font-sans antialiased min-h-screen flex flex-col justify-between">
      
      {/* Main Hero Content */}
      <main className="grow flex items-center justify-center">
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="space-y-6 max-w-xl">
              <span className="inline-block bg-red-50 text-red-500 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                Now Live // Exclusive Access
              </span>
              
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
                Bold style for the <span className="underline decoration-red-500 decoration-4 underline-offset-4">fearless</span> generation.
              </h1>
              
              <p className="text-lg text-gray-500 leading-relaxed">
                Explore our premium minimal collection designed to elevate your daily aesthetic without breaking the bank. Engineered for comfort, styled for impact.
              </p>
              
              {/* Call to Action Buttons to Product Page */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => window.location.href = '/products'}
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-red-500 rounded-xl shadow-lg shadow-red-500/20 hover:bg-red-600 hover:shadow-red-600/30 active:scale-[0.98] transition-all group"
                >
                  View Products
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </button>
   
              </div>
            </div>

            {/* Right Visual Column Container */}
            <div className="relative lg:h-[400px] w-full bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center overflow-hidden p-8 aspect-square md:aspect-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-red-500/10 to-transparent pointer-events-none" />
              
              <div className="text-center space-y-3 z-10">
                <div className="w-20 h-20 mx-auto bg-white rounded-2xl shadow-md flex items-center justify-center text-red-500">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                  </svg>
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">Premium E-Commerce Canvas</h3>
                <p className="text-xs text-gray-400 max-w-xs mx-auto">Drop your primary brand campaign image or featured lookbook file directly into this layout block.</p>
              </div>
            </div>

          </div>
        </section>
      </main>

      
    </div>
  );
}