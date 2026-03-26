export default function Home() {
  return (
    <>
      {/* Section 1: Hero */}
      <header className="relative bg-[#111111] overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 dot-pattern opacity-30"></div>
        <div className="max-w-7xl mx-auto px-8 relative grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary-fixed-dim text-xs font-mono tracking-widest uppercase mb-6 rounded">
              FREELANCE MADE SIMPLE
            </span>
            <h1 className="text-5xl md:text-7xl font-headline text-white mb-8 leading-tight">
              Find the Perfect <br />
              <span className="text-primary-fixed-dim">Freelance Services</span>
            </h1>
            <p className="text-surface-container-highest text-lg max-w-xl mb-10 leading-relaxed opacity-80">
              Track, collaborate, and manage freelance hiring with an editorial-grade interface designed for high-growth teams and world-class talent.
            </p>
            <div className="flex items-center bg-white rounded-xl p-2 shadow-2xl max-w-xl group focus-within:ring-2 ring-primary/20 transition-all mb-8">
              <span className="material-symbols-outlined text-outline px-3">search</span>
              <input className="flex-grow border-none focus:ring-0 text-on-surface font-body py-3 bg-transparent placeholder-outline" placeholder="Search for any service..." type="text" />
              <button className="bg-primary text-on-primary px-8 py-3 rounded-lg font-bold hover:bg-primary-container transition-all">Search</button>
            </div>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-1.5 rounded-full bg-[#1b1b1b] text-surface-container-highest text-xs font-medium hover:bg-surface-variant/10 cursor-pointer transition-colors">Web Development</span>
              <span className="px-4 py-1.5 rounded-full bg-[#1b1b1b] text-surface-container-highest text-xs font-medium hover:bg-surface-variant/10 cursor-pointer transition-colors">Graphic Design</span>
              <span className="px-4 py-1.5 rounded-full bg-[#1b1b1b] text-surface-container-highest text-xs font-medium hover:bg-surface-variant/10 cursor-pointer transition-colors">Content Writing</span>
              <span className="px-4 py-1.5 rounded-full bg-[#1b1b1b] text-surface-container-highest text-xs font-medium hover:bg-surface-variant/10 cursor-pointer transition-colors">AI Prompting</span>
            </div>
          </div>
          <div className="md:col-span-5 relative">
            <div className="bg-surface-container-lowest p-6 rounded-2xl editorial-shadow rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center gap-4 mb-6">
                <img className="w-16 h-16 rounded-full object-cover" data-alt="professional portrait of a creative director woman with a warm smile in a brightly lit studio setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkBONtWiJOXojXPrD20dJH5ak8ml_WmhWcwKOFH8E3Lc5JBXYs6JNbT98DjdxEF1mf_bC3_AHQGMDNT9hiIjhZx-i0HpJF4o2Ezo6cfOK4SbTLV-QLuvCWK93t0QY4g_X0jROL0Rv11eQCe9UT06dL89O0iN2XfTJsL20nfMpsIy0NTeT31TLAcAI71rMGDQC70ks_P7fhPJcBoU-1xfKhnNFn3N5GThRzv_l8bBI0PTMcFJ3_0n1yAXwqY6YKxfb_F0F83iYw5FST" alt="Elena Rodriguez" />
                <div>
                  <h3 className="font-headline text-lg text-on-surface">Elena Rodriguez</h3>
                  <p className="text-sm text-on-surface-variant">Senior Product Designer</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[94%]"></div>
                </div>
                <div className="flex justify-between text-xs font-mono text-outline">
                  <span>PROJECT STATUS: ACTIVE</span>
                  <span>94% COMPLETE</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="p-3 bg-surface-container-low rounded-lg">
                    <p className="text-[10px] text-outline uppercase tracking-wider">Hourly Rate</p>
                    <p className="font-headline text-xl text-primary">$120</p>
                  </div>
                  <div className="p-3 bg-surface-container-low rounded-lg">
                    <p className="text-[10px] text-outline uppercase tracking-wider">Rating</p>
                    <p className="font-headline text-xl text-primary">4.9/5</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-on-primary p-4 rounded-xl shadow-xl hidden lg:block">
              <span className="material-symbols-outlined text-3xl mb-2" data-weight="fill">verified</span>
              <p className="text-xs font-bold leading-tight uppercase">Top 1% <br /> Talent</p>
            </div>
          </div>
        </div>
      </header>

      {/* Section 2: Trusted By */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-8">
          <p className="text-center text-outline text-sm font-mono tracking-widest uppercase mb-12">Trusted by 10,000+ companies</p>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-12 items-center opacity-40 grayscale contrast-125">
            <img className="h-8 object-contain mx-auto" data-alt="abstract minimalist corporate logo in grayscale for a tech company" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbHN3dILFoGTy9NZT9ZvoUOFWqfFIulNk01c7Uwn8Sx9kANa6Re6qNirAMwHGkoDE0xeqaG69q3hdYauK0eC0h8u6x6gbRo3iTiE9AcmEmsRf3AY_UyY8k_Cfl8yD0mxhmY3xByrFigef1bWH15ptQZqN53-pkHW5ioK6IpMISsjguY02p7ucDh4pdnt0zYtCIf61ChBM8-wVyWnRqpYESuAPLO2hGHPiZuhE8CPJzRU9QH4QB2VLyYTvefjy7xBv-Rj8aivF_xqfJ" alt="Company Logo" />
            <img className="h-6 object-contain mx-auto" data-alt="minimalist typographic logo in grayscale for a modern venture capital firm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEg4VrBLw9aljWgzsa6hmCJ3pTgpuwuH7-9KlvDBQcQ0owyE5wdNDiiVCaXNVP9RlNO6_YiMHOl0_P0Wvgv2NfKyrdhL69lMLc2rqcTel1Uw4QvmAZyZpmfYGXZf3lWuvBtv9X2IoQaL94az_HiZcK_ltv4qv8bu_2wQDjPn2cJSmsNPxNnEAHfzfMPL97lwmMX4DY_HahdYJko54kAiAEsJDNl1pY8L2rpo9WGOuus-3zzMkl93AxmjYSz1Wz8H3hUWJI9ff8tR2S" alt="Company Logo" />
            <img className="h-10 object-contain mx-auto" data-alt="circular geometric logo in grayscale for a global logistics provider" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGeZKJ_p9-mkavwLskH5MRLUag1Z6NbsLMepqmo0f4ZZ_aay1qrpqt03Z9P0frRiZ_3Mm6TGf6e_p_k0Jr3sGsQeeaD2ByF3ovmUWhCQgZ_iU50PKhZ6mSl5Esj0aOddNw5Y2thLGJw_2v1bPBwwlD6OfOhp9HXNmgRqkJPKbFmNUeM9MVlSkdxuG5akCovzLcPToMlwpQlofOBoUtsy2PGwEYNUdKtkwBRkyRkSVCPHAJuSTihqndyxX0lK8p1XyKfIg56l9KKUdL" alt="Company Logo" />
            <img className="h-7 object-contain mx-auto" data-alt="clean sans-serif wordmark logo in grayscale for a software startup" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA491n4L_hwDEXRyhzl2ZNibagQZPhf4-FNGQIK28Yll9wphjhvUQ3c_0OYnambe87eR8_F6P6pQHH6E8iYuAWRpnTw5v5GJVMiHrdVqk-9N9TMX1RGgtvFuibaU8kQ7m6Dsbcrt-OuVgCNsOOHHThOFCOqMH9PI-EvMl_II-39ExlCbSxFp6jcbqUApMqdGOJXQbd__KquIZIm6ar9X_7QYVf3WbMcKaoGatHpwsSXALFH-aLWikFxnNkwXum-TyGRap3z7L64WMCU" alt="Company Logo" />
            <img className="h-9 object-contain mx-auto" data-alt="bold modern monogram logo in grayscale for a creative agency" src="https://lh3.googleusercontent.com/aida-public/AB6AXuChswtGdEUphEY3VK1HqqJ8uD3GZ4OHsCk68glmPG-q50asWDi6NU03yxztu7S_ufPck3cWodt8-wCBrkvVH457GWMPQeWZq96vsb-geXJwJCfGMlyAyPrrmA0fSaqiLcXS309gYUCSdMNTYC2zY99lUX3vKFudm0iK6P6Sg2tMljhwq5mMdwoBElYE6UAyIdY0Yd2K8UbEvTEaX5UARj1YKzIB_qnYFP3Lmynn6MfVKyCjnciZqd9AAs5jO84Q73_9Cb9RW2a0njFA" alt="Company Logo" />
            <img className="h-8 object-contain mx-auto" data-alt="elegant script-based logo in grayscale for a boutique lifestyle brand" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQPKGWoWni6GnZIgc0Ps1Qvz_IaOlvAJUnmywiu0Knn5da2DtTMEHYw_9e_bqCTOMNKCFFgMA7xNGWHb0A5bdmRp6z4wE9CL1QLQx2JzflSKzFlzcbUWGOIYR1NzSeCD9NOC58WfrTCc-mYOJ9VuEANV41AaQ-Ar7HB3Fnox2eZzw3WD_rF_rFPvCCVptUPq7D7m--qjxgkENa56XFrmdR9JD2nsu9cGhtWrOQ3p1oN0uhC0r7l-Fw6GF4lte3wK_R1EW9DcdOdj_3" alt="Company Logo" />
          </div>
        </div>
      </section>

      {/* Section 3: How It Works */}
      <section className="bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-20">
            <p className="text-primary font-mono text-sm tracking-widest uppercase mb-4">HOW IT WORKS</p>
            <h2 className="text-4xl md:text-5xl font-headline text-on-surface">Hire in 3 Simple Steps</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-16">
            <div className="relative">
              <div className="w-16 h-16 bg-surface-container-lowest rounded-2xl flex items-center justify-center mb-8 editorial-shadow">
                <span className="material-symbols-outlined text-primary text-3xl">description</span>
              </div>
              <h3 className="text-2xl font-headline mb-4">Post Your Job</h3>
              <p className="text-on-surface-variant leading-relaxed">Clearly define your project needs and budget. Our platform helps you draft the perfect brief to attract top-tier experts.</p>
            </div>
            <div className="relative">
              <div className="w-16 h-16 bg-surface-container-lowest rounded-2xl flex items-center justify-center mb-8 editorial-shadow">
                <span className="material-symbols-outlined text-primary text-3xl">group</span>
              </div>
              <h3 className="text-2xl font-headline mb-4">Review Proposals</h3>
              <p className="text-on-surface-variant leading-relaxed">Our matching algorithm filters the best candidates. Review portfolios, previous client feedback, and interview talent directly.</p>
            </div>
            <div className="relative">
              <div className="w-16 h-16 bg-surface-container-lowest rounded-2xl flex items-center justify-center mb-8 editorial-shadow">
                <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
              </div>
              <h3 className="text-2xl font-headline mb-4">Hire &amp; Collaborate</h3>
              <p className="text-on-surface-variant leading-relaxed">Once you&apos;ve found the right fit, use our workspace to track progress, release milestones, and finalize high-quality work.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Top Categories */}
      <section className="bg-surface py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-4xl font-headline text-on-surface">Browse Top Categories</h2>
            <a className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all" href="#">
              See all categories <span className="material-symbols-outlined">chevron_right</span>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Category Card */}
            <div className="group p-8 bg-surface-container-low rounded-2xl hover:bg-surface-container-lowest transition-all duration-300 cursor-pointer">
              <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary">code</span>
              </div>
              <h4 className="text-xl font-headline mb-2">Web Development</h4>
              <p className="text-outline text-sm font-mono uppercase tracking-tighter">1,240+ freelancers</p>
            </div>
            <div className="group p-8 bg-surface-container-low rounded-2xl hover:bg-surface-container-lowest transition-all duration-300 cursor-pointer">
              <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary">palette</span>
              </div>
              <h4 className="text-xl font-headline mb-2">Graphic Design</h4>
              <p className="text-outline text-sm font-mono uppercase tracking-tighter">980+ freelancers</p>
            </div>
            <div className="group p-8 bg-surface-container-low rounded-2xl hover:bg-surface-container-lowest transition-all duration-300 cursor-pointer">
              <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary">edit_note</span>
              </div>
              <h4 className="text-xl font-headline mb-2">Content Writing</h4>
              <p className="text-outline text-sm font-mono uppercase tracking-tighter">850+ freelancers</p>
            </div>
            <div className="group p-8 bg-surface-container-low rounded-2xl hover:bg-surface-container-lowest transition-all duration-300 cursor-pointer">
              <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary">trending_up</span>
              </div>
              <h4 className="text-xl font-headline mb-2">Digital Marketing</h4>
              <p className="text-outline text-sm font-mono uppercase tracking-tighter">1,100+ freelancers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Featured Freelancers */}
      <section className="bg-surface-container-low py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-headline text-on-surface mb-16">Meet Top-Rated Talent</h2>
          <div className="flex gap-8 overflow-x-auto pb-12 snap-x no-scrollbar">
            {/* Freelancer Card 1 */}
            <div className="min-w-[320px] snap-start bg-surface-container-lowest p-6 rounded-2xl editorial-shadow">
              <div className="relative mb-6">
                <img className="w-full h-48 object-cover rounded-xl" data-alt="professional male photographer headshot with glasses and a friendly gaze in a daylight studio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIBevv0Z0QM_9yBBRKStrpHA1OjqeIXb3A4vjAkIx7GK6iCFaIqVO3NJJhwidY4pNT3FIlUTSyjLLh8SztAjCSAYuqYoBJbA5jgvwsio3ZHFlt-tTOLSd2rrmeOOIei6ChyW_ZqhZRZa3nGggaB0lyFCcm5rM9TArhOFCDirxh3ixlZKs1nza9-NMx7lXDSYUZfGYziW533YlIHZ523HM2bJzO8KZxETqiaNUvEEpa2AzgiRysX6gg0hr7cTwG-HyWZS3cFpTagUsP" alt="Marcus" />
                <span className="absolute top-3 left-3 px-2 py-1 bg-primary text-on-primary text-[10px] font-bold uppercase rounded">Top Rated</span>
              </div>
              <h4 className="text-xl font-headline mb-1">Marcus Thorne</h4>
              <p className="text-on-surface-variant text-sm mb-4">Lead Full-Stack Developer</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-bold text-on-surface-variant uppercase">React</span>
                <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-bold text-on-surface-variant uppercase">Node.js</span>
                <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-bold text-on-surface-variant uppercase">AWS</span>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-outline-variant/20">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-lg" data-weight="fill">star</span>
                  <span className="font-mono text-sm font-bold">5.0</span>
                </div>
                <p className="font-headline text-primary">$150<span className="text-xs font-sans font-normal text-outline">/hr</span></p>
              </div>
              <button className="w-full mt-6 py-3 bg-surface-container-high text-primary font-bold rounded-lg hover:bg-primary hover:text-on-primary transition-all">View Profile</button>
            </div>
            {/* Freelancer Card 2 */}
            <div className="min-w-[320px] snap-start bg-surface-container-lowest p-6 rounded-2xl editorial-shadow">
              <div className="relative mb-6">
                <img className="w-full h-48 object-cover rounded-xl" data-alt="portrait of a young female designer with blue hair and creative accessories in a high-fashion studio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDn87CrDq3hYBpA97eLB1AsEw5jFfkvY6Ux_dZf0KqU4qQNax61Ui_ZTSQvy-Kg5QdW5t-R2gmEKSnO6fgyMDKeblZvFwWhJTIh-5LfoRn1ymQ4KbFROYVNWn6AJcbQQyDszyPjd11zMMEhpAs5aar4jN0tbEd0tx8t4J2cwcRBVrIDS-mK6ZTR7VnR-tW2qMdVIWaIRfEmv_HPaH2Vtf_J-dzRSGDV_H4LgjWwe3eDb6_ARC91DAmDqrVgTTxumMKz_cJQoGld92N" alt="Aria" />
                <span className="absolute top-3 left-3 px-2 py-1 bg-primary text-on-primary text-[10px] font-bold uppercase rounded">Pro</span>
              </div>
              <h4 className="text-xl font-headline mb-1">Aria Vance</h4>
              <p className="text-on-surface-variant text-sm mb-4">Brand Strategy Consultant</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-bold text-on-surface-variant uppercase">Branding</span>
                <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-bold text-on-surface-variant uppercase">Logo Design</span>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-outline-variant/20">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-lg" data-weight="fill">star</span>
                  <span className="font-mono text-sm font-bold">4.9</span>
                </div>
                <p className="font-headline text-primary">$95<span className="text-xs font-sans font-normal text-outline">/hr</span></p>
              </div>
              <button className="w-full mt-6 py-3 bg-surface-container-high text-primary font-bold rounded-lg hover:bg-primary hover:text-on-primary transition-all">View Profile</button>
            </div>
            {/* Freelancer Card 3 */}
            <div className="min-w-[320px] snap-start bg-surface-container-lowest p-6 rounded-2xl editorial-shadow">
              <div className="relative mb-6">
                <img className="w-full h-48 object-cover rounded-xl" data-alt="close-up of a sophisticated older gentleman with silver hair and a sharp navy suit" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWtDNOy6x-WIdKvu3K_xG_-fvmA54ZckXpMtWM1xiamTCfiq2hzxX8YFlYxtr_nFj3XXChFcD-X0X10ah-Srxo2dPzRUwnJqLUWXsRPM2hoNcGgse1csv9ZvA9mJgJFFv0xQa7SkoEJCtVZLkjqRdJ5P6l4t4knczMLXVCq1-136mnqDuo5RkPy_VBY7sZGEE9InywCy6KlT6IXUwFL3rJ38_VqMhm5ERbBKOu1R6mpzCGmzVsrU63qPuEJj368Ey4RS6lk5zFr1d6" alt="Julian" />
              </div>
              <h4 className="text-xl font-headline mb-1">Julian Harth</h4>
              <p className="text-on-surface-variant text-sm mb-4">Financial Analyst</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-bold text-on-surface-variant uppercase">Forecasting</span>
                <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-bold text-on-surface-variant uppercase">Excel</span>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-outline-variant/20">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-lg" data-weight="fill">star</span>
                  <span className="font-mono text-sm font-bold">5.0</span>
                </div>
                <p className="font-headline text-primary">$210<span className="text-xs font-sans font-normal text-outline">/hr</span></p>
              </div>
              <button className="w-full mt-6 py-3 bg-surface-container-high text-primary font-bold rounded-lg hover:bg-primary hover:text-on-primary transition-all">View Profile</button>
            </div>
            {/* Freelancer Card 4 */}
            <div className="min-w-[320px] snap-start bg-surface-container-lowest p-6 rounded-2xl editorial-shadow">
              <div className="relative mb-6">
                <img className="w-full h-48 object-cover rounded-xl" data-alt="professional woman in corporate attire sitting at a clean desk in a modern glass office" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIo_Aeo9KjSzdh4Af6cMgUnbj5zbOdvF2RENEw5jb8XrfdaxSiDAyjEEMBRCuIUmBRKTnLzIJRPLz6Fow92-UJPf6AhwKRALRh8N2x024XABpFqAr1FzLl94oiLVX9mKdC7iRciTPtA6HXjJ52vOqnC3oWXIBOcfcBm2PCiVumXqIefmM4H3T-WYgESKJ4Vhdvy2V6NSLNeMy7uzHUL9Z_Q0tsf3efgZXGYktgl4MnwUiAJS_lXUBYTy-dvvUuR9vb2Im86SJmQr36" alt="Sarah" />
                <span className="absolute top-3 left-3 px-2 py-1 bg-primary text-on-primary text-[10px] font-bold uppercase rounded">Expert</span>
              </div>
              <h4 className="text-xl font-headline mb-1">Sarah Jenkins</h4>
              <p className="text-on-surface-variant text-sm mb-4">UX Researcher</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-bold text-on-surface-variant uppercase">Interviews</span>
                <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-bold text-on-surface-variant uppercase">Usability</span>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-outline-variant/20">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-lg" data-weight="fill">star</span>
                  <span className="font-mono text-sm font-bold">4.8</span>
                </div>
                <p className="font-headline text-primary">$135<span className="text-xs font-sans font-normal text-outline">/hr</span></p>
              </div>
              <button className="w-full mt-6 py-3 bg-surface-container-high text-primary font-bold rounded-lg hover:bg-primary hover:text-on-primary transition-all">View Profile</button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Why Veritas */}
      <section className="bg-surface py-24">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-headline text-on-surface mb-8 leading-tight">Everything You Need to Hire Smarter</h2>
            <p className="text-on-surface-variant text-lg mb-12 opacity-80">Managing a distributed workforce shouldn&apos;t feel like chaos. Veritas centralizes the entire lifecycle.</p>
            <div className="space-y-8 mb-12">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary" data-weight="fill">check_circle</span>
                <div>
                  <h5 className="font-bold mb-1">Vetted Talent Network</h5>
                  <p className="text-sm text-on-surface-variant">Only the top 3% of applicants pass our rigorous vetting process.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary" data-weight="fill">check_circle</span>
                <div>
                  <h5 className="font-bold mb-1">Secure Escrow Payments</h5>
                  <p className="text-sm text-on-surface-variant">Funds are only released once milestones are approved by you.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary" data-weight="fill">check_circle</span>
                <div>
                  <h5 className="font-bold mb-1">Integrated Workspace</h5>
                  <p className="text-sm text-on-surface-variant">Real-time chat, file sharing, and contract management in one place.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary" data-weight="fill">check_circle</span>
                <div>
                  <h5 className="font-bold mb-1">Global Compliance</h5>
                  <p className="text-sm text-on-surface-variant">We handle taxes, NDAs, and international legal documentation.</p>
                </div>
              </div>
            </div>
            <button className="px-8 py-4 bg-primary text-on-primary rounded-lg font-bold flex items-center gap-2 hover:bg-primary-container transition-all">
              Start Hiring Today <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <div className="relative">
            <div className="bg-surface-container p-4 rounded-2xl shadow-2xl overflow-hidden">
              <div className="flex gap-3 mb-4">
                <div className="w-3 h-3 bg-error rounded-full"></div>
                <div className="w-3 h-3 bg-secondary-container rounded-full"></div>
                <div className="w-3 h-3 bg-primary rounded-full"></div>
              </div>
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-4 space-y-3">
                  <div className="h-10 bg-surface-container-lowest rounded-lg"></div>
                  <div className="h-10 bg-surface-container-lowest rounded-lg"></div>
                  <div className="h-40 bg-primary/5 rounded-lg border border-primary/10 p-3">
                    <p className="text-[10px] font-bold text-primary mb-2 uppercase">Milestones</p>
                    <div className="space-y-2">
                      <div className="h-2 w-full bg-primary/20 rounded-full"></div>
                      <div className="h-2 w-3/4 bg-primary/20 rounded-full"></div>
                    </div>
                  </div>
                </div>
                <div className="col-span-8 space-y-4">
                  <div className="p-4 bg-surface-container-lowest rounded-lg h-full">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 rounded-full bg-surface-container"></div>
                      <div className="h-2 w-24 bg-surface-container rounded-full"></div>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-surface-container-low p-3 rounded-lg rounded-tl-none mr-12">
                        <div className="h-2 w-full bg-outline-variant/30 rounded-full mb-2"></div>
                        <div className="h-2 w-2/3 bg-outline-variant/30 rounded-full"></div>
                      </div>
                      <div className="bg-primary/10 p-3 rounded-lg rounded-tr-none ml-12">
                        <div className="h-2 w-full bg-primary/30 rounded-full mb-2"></div>
                        <div className="h-2 w-1/2 bg-primary/30 rounded-full"></div>
                      </div>
                      <div className="h-24 bg-surface-container-low rounded-lg flex items-center justify-center">
                        <span className="material-symbols-outlined text-outline">image</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Testimonials */}
      <section className="bg-[#111111] py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-8 relative">
          <h2 className="text-4xl font-headline text-white text-center mb-20">Loved by Teams Worldwide</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial Card */}
            <div className="p-10 bg-[#1b1b1b] rounded-2xl border border-outline-variant/10">
              <div className="flex text-primary-fixed-dim mb-6">
                <span className="material-symbols-outlined" data-weight="fill">star</span>
                <span className="material-symbols-outlined" data-weight="fill">star</span>
                <span className="material-symbols-outlined" data-weight="fill">star</span>
                <span className="material-symbols-outlined" data-weight="fill">star</span>
                <span className="material-symbols-outlined" data-weight="fill">star</span>
              </div>
              <p className="text-lg text-surface-container-highest italic mb-8 leading-relaxed">&quot;Veritas changed how we scale. The quality of designers we found here is comparable to top-tier agencies at a fraction of the friction.&quot;</p>
              <div className="flex items-center gap-4">
                <img className="w-12 h-12 rounded-full object-cover" data-alt="portrait of a young man with beard and denim shirt in a casual outdoor urban setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOs3QkwOskjQ0qQDTh5rgsbBkP1ynubpShhAp27V0UvisNeYknpUe_2dgQQ5os-UbL1jPoiHejZ4JDUVO3PWqlcmHQ8sAfbpSu6Z2IhbZfhqa4xNv5TmStrk8Rf0YPXqoS9NWJ1lWtT8ECkcsvCrif26O2KRvSw-QcM45nl0M-2whcHZLnxETaU0Ul0_0UJxN51vJxl_MbD76PigX8w1WRJFMwQUFgDgNQH_HLRZpq5SbMJ6oRh708V6vTiO0F-wZnPtveQjE5AS9s" alt="David" />
                <div>
                  <p className="font-bold text-white">David Chen</p>
                  <p className="text-xs text-outline uppercase tracking-wider">CTO, Flux Media</p>
                </div>
              </div>
            </div>
            <div className="p-10 bg-[#1b1b1b] rounded-2xl border border-outline-variant/10">
              <div className="flex text-primary-fixed-dim mb-6">
                <span className="material-symbols-outlined" data-weight="fill">star</span>
                <span className="material-symbols-outlined" data-weight="fill">star</span>
                <span className="material-symbols-outlined" data-weight="fill">star</span>
                <span className="material-symbols-outlined" data-weight="fill">star</span>
                <span className="material-symbols-outlined" data-weight="fill">star</span>
              </div>
              <p className="text-lg text-surface-container-highest italic mb-8 leading-relaxed">&quot;The workspace tools are better than our internal PM software. Tracking milestones and payments is actually enjoyable now.&quot;</p>
              <div className="flex items-center gap-4">
                <img className="w-12 h-12 rounded-full object-cover" data-alt="portrait of a professional woman with a gentle expression and minimalist jewelry in a soft-lit environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAP6pDxn2NB6PrN0KHsOa2OFILA4pXWBzGq9nd_WYM8eoZV2BFy_Y_V4UnqgX3xgHAGGDflkK5OeBplyx0YwYFT_VI-1ExQshmvYab0AnITAa0MZ9jcADk8pY5b5Pkhz1rlWd6I1XcLGlzaedduxBQaqEQo9ggcv7-F-Rvz5ul3UZeOXpH5Co2XqH1rrfZghSepV0x6N_BxGn5LTfacoZpQ5ZNRNtgohCoOBycnImgpP3CdTVdFpWEmg5dw4JQyggRJPk_QbfUuetg-" alt="Lara" />
                <div>
                  <p className="font-bold text-white">Lara Croft</p>
                  <p className="text-xs text-outline uppercase tracking-wider">Founder, Odyssey</p>
                </div>
              </div>
            </div>
            <div className="p-10 bg-[#1b1b1b] rounded-2xl border border-outline-variant/10">
              <div className="flex text-primary-fixed-dim mb-6">
                <span className="material-symbols-outlined" data-weight="fill">star</span>
                <span className="material-symbols-outlined" data-weight="fill">star</span>
                <span className="material-symbols-outlined" data-weight="fill">star</span>
                <span className="material-symbols-outlined" data-weight="fill">star</span>
                <span className="material-symbols-outlined" data-weight="fill">star</span>
              </div>
              <p className="text-lg text-surface-container-highest italic mb-8 leading-relaxed">&quot;Searching for niche experts like AI prompt engineers was impossible before Veritas. We found our lead consultant in 48 hours.&quot;</p>
              <div className="flex items-center gap-4">
                <img className="w-12 h-12 rounded-full object-cover" data-alt="confident professional man in a tailored grey suit standing in front of a modern architectural background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAt2wqS9T-gb3UJDrBOQ6XVAeHx3zE1LB5XVOvSp0KsdqydwrZrlr_dDhVKIIr9ru-dO6bci0XwF-zj_EtCeb3bT1sw4ONK1TeyqBET5G9en7ecm3ZG3UDRyq8dEt9HOOWyfJzi-nlNgfCxuteUoj2kb-iBjgJJrmkwIT8RrjMwNLta29mjo-IHBmoWT38jThmrVElIPQ-kWqXnYzMCC3oadAGha0B9gFlXvW8l7BnuBt2IjXgaNVvvI9NJI3bZ4-MCbvAP4ju5NPJG" alt="James" />
                <div>
                  <p className="font-bold text-white">James Sterling</p>
                  <p className="text-xs text-outline uppercase tracking-wider">Operations at Lumina</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Stats Banner */}
      <section className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-headline text-on-primary mb-2">50K+</p>
              <p className="text-on-primary-container font-mono text-xs uppercase tracking-widest opacity-80">Freelancers</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-headline text-on-primary mb-2">10K+</p>
              <p className="text-on-primary-container font-mono text-xs uppercase tracking-widest opacity-80">Companies</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-headline text-on-primary mb-2">98%</p>
              <p className="text-on-primary-container font-mono text-xs uppercase tracking-widest opacity-80">Satisfaction</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-headline text-on-primary mb-2">$2M+</p>
              <p className="text-on-primary-container font-mono text-xs uppercase tracking-widest opacity-80">Paid Out</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: CTA Banner */}
      <section className="bg-[#111111] py-32 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none">
          <span className="text-[40rem] font-headline text-white leading-none">V</span>
        </div>
        <div className="max-w-4xl mx-auto px-8 relative text-center">
          <h2 className="text-5xl md:text-7xl font-headline text-white mb-8">Ready to Build Your Dream Team?</h2>
          <p className="text-surface-container-highest text-xl mb-12 opacity-70">Experience the difference of a marketplace that prioritizes quality over quantity.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="px-10 py-5 bg-primary text-on-primary rounded-xl font-bold text-lg hover:bg-primary-container transition-all">
              Post a Job →
            </button>
            <button className="px-10 py-5 bg-transparent border-2 border-outline-variant text-white rounded-xl font-bold text-lg hover:bg-white/5 transition-all">
              Browse Freelancers
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
