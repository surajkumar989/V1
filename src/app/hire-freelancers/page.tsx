import React from "react";

export default function HireFreelancersPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#111111] overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 dot-pattern opacity-30"></div>
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="max-w-2xl">
            <h1 className="font-headline text-5xl md:text-6xl text-white mb-6 leading-tight">
              Find Your Perfect Freelancer
            </h1>
            <p className="text-[#e0bfb4] text-lg mb-10 max-w-lg font-body">
              Access an elite network of curated professionals for your most ambitious projects. Quality, vetted, and ready to deliver.
            </p>
            <div className="flex items-center bg-white rounded-xl p-2 shadow-2xl max-w-xl group focus-within:ring-2 ring-primary/20 transition-all">
              <span className="material-symbols-outlined text-outline px-3">search</span>
              <input className="flex-grow border-none focus:ring-0 text-on-surface font-body py-3 outline-none" placeholder="Search by skill, name or expertise..." type="text" />
              <button className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-container transition-all">Search</button>
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              <span className="text-white/60 text-sm py-2 mr-2">Popular:</span>
              <button className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors">UI Design</button>
              <button className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors">Python Dev</button>
              <button className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors">Copywriting</button>
              <button className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors">Video Editing</button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-8 py-16 flex gap-12 bg-white">
        {/* Left Sidebar: Filters */}
        <aside className="w-[280px] flex-shrink-0">
          <div className="sticky top-[100px]">
            <div className="flex justify-between items-baseline mb-8">
              <h3 className="font-headline text-2xl text-on-surface">Filters</h3>
              <button className="text-primary font-bold text-xs uppercase tracking-wider hover:underline">Clear All</button>
            </div>
            {/* Category Filter */}
            <div className="mb-10">
              <p className="font-bold text-sm text-on-surface-variant uppercase tracking-widest mb-4">Category</p>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="w-4 h-4 text-primary focus:ring-primary/20 border-outline-variant" name="category" type="radio" />
                  <span className="text-sm text-on-surface group-hover:text-primary transition-colors">All Categories</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-4 h-4 text-primary focus:ring-primary/20 border-outline-variant" name="category" type="radio" />
                  <span className="text-sm text-on-surface group-hover:text-primary transition-colors">Design &amp; Creative</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-4 h-4 text-primary focus:ring-primary/20 border-outline-variant" name="category" type="radio" />
                  <span className="text-sm text-on-surface group-hover:text-primary transition-colors">Development &amp; IT</span>
                </label>
              </div>
            </div>
            {/* Hourly Rate */}
            <div className="mb-10">
              <p className="font-bold text-sm text-on-surface-variant uppercase tracking-widest mb-4">Hourly Rate</p>
              <input className="w-full h-1 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary" type="range" />
              <div className="flex justify-between mt-2 font-mono text-xs text-outline">
                <span>$10/hr</span>
                <span>$200/hr+</span>
              </div>
            </div>
            {/* Minimum Rating */}
            <div className="mb-10">
              <p className="font-bold text-sm text-on-surface-variant uppercase tracking-widest mb-4">Minimum Rating</p>
              <div className="flex gap-1">
                <span className="material-symbols-outlined text-primary" data-weight="fill">star</span>
                <span className="material-symbols-outlined text-primary" data-weight="fill">star</span>
                <span className="material-symbols-outlined text-primary" data-weight="fill">star</span>
                <span className="material-symbols-outlined text-primary" data-weight="fill">star</span>
                <span className="material-symbols-outlined text-outline-variant">star</span>
                <span className="ml-2 text-xs text-on-surface-variant self-center">4.0 &amp; Up</span>
              </div>
            </div>
            {/* Availability */}
            <div className="mb-10">
              <p className="font-bold text-sm text-on-surface-variant uppercase tracking-widest mb-4">Availability</p>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="w-4 h-4 text-primary focus:ring-primary/20 border-outline-variant" name="avail" type="radio" />
                  <span className="text-sm text-on-surface">Available Now</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-4 h-4 text-primary focus:ring-primary/20 border-outline-variant" name="avail" type="radio" />
                  <span className="text-sm text-on-surface">Part-time</span>
                </label>
              </div>
            </div>
            {/* Skills Tag Cloud */}
            <div>
              <p className="font-bold text-sm text-on-surface-variant uppercase tracking-widest mb-4">Skills</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-surface-container-low text-on-surface-variant text-[10px] font-bold rounded uppercase tracking-tighter hover:bg-primary hover:text-white cursor-pointer transition-colors">React</span>
                <span className="px-3 py-1 bg-surface-container-low text-on-surface-variant text-[10px] font-bold rounded uppercase tracking-tighter hover:bg-primary hover:text-white cursor-pointer transition-colors">Figma</span>
                <span className="px-3 py-1 bg-surface-container-low text-on-surface-variant text-[10px] font-bold rounded uppercase tracking-tighter hover:bg-primary hover:text-white cursor-pointer transition-colors">Node.js</span>
                <span className="px-3 py-1 bg-surface-container-low text-on-surface-variant text-[10px] font-bold rounded uppercase tracking-tighter hover:bg-primary hover:text-white cursor-pointer transition-colors">SEO</span>
                <span className="px-3 py-1 bg-surface-container-low text-on-surface-variant text-[10px] font-bold rounded uppercase tracking-tighter hover:bg-primary hover:text-white cursor-pointer transition-colors">Three.js</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Content: Results */}
        <section className="flex-grow">
          {/* Results Header */}
          <div className="flex justify-between items-center mb-10 pb-6 border-b border-outline-variant/10">
            <p className="font-headline text-lg text-on-surface">
              <span className="font-mono text-primary mr-1">1,240</span> freelancers found
            </p>
            <div className="flex items-center gap-3">
              <span className="text-xs text-on-surface-variant uppercase font-bold tracking-widest">Sort by:</span>
              <select className="border-none bg-surface-container-low text-sm font-bold rounded-lg px-4 py-2 focus:ring-primary/10 outline-none">
                <option>Highest Rated</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
              </select>
            </div>
          </div>

          {/* Freelancer Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group bg-surface-container-lowest rounded-2xl p-6 border border-transparent hover:border-outline-variant/20 hover:shadow-2xl transition-all duration-300">
              <div className="relative w-20 h-20 mb-6">
                <img className="w-full h-full object-cover rounded-full" data-alt="professional portrait of a smiling woman with glasses in a modern studio setting with warm directional lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJTLELWv6Sf5rnRrWugcoAykH9JlpjSfEmUPuoLVlWIJX3est9YRhf1qD1lS3GKIygi7TVAy1DoQaBCKV9pQhH2lThDH8xDpbJJNaQhTWsYEnw5SxdpQouCYyms_uNmRvgWZyKhRXL-8QqWGZOvhHxZptvLVe05gLFNYEgf0SNEyPo10UDpvCwd-jhX7G1TwdJ9s1Irdi74ClMrk83HPMtl0rr8y-bgzbpJ14gzMh50N2h69OTtWJ10ZpSi43YEdwUIJmSflFALT0k" alt="Elena Vance" />
                <span className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></span>
              </div>
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-headline text-xl">Elena Vance</h4>
                  <span className="material-symbols-outlined text-primary text-base" data-weight="fill" title="Verified Expert">verified</span>
                </div>
                <p className="text-sm text-on-surface-variant">Senior Brand Identity Designer</p>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-6">
                <span className="px-2 py-0.5 bg-surface-container text-[10px] font-bold uppercase rounded">Logos</span>
                <span className="px-2 py-0.5 bg-surface-container text-[10px] font-bold uppercase rounded">Typography</span>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10">
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="material-symbols-outlined text-primary text-xs" data-weight="fill">star</span>
                    <span className="font-mono text-sm font-bold">4.9</span>
                  </div>
                  <p className="font-mono text-xs text-outline font-bold">$45/hr</p>
                </div>
                <button className="bg-surface-container-high text-primary px-4 py-2 rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-all">View Profile</button>
              </div>
            </div>
            {/* Card 2 */}
            <div className="group bg-surface-container-lowest rounded-2xl p-6 border border-transparent hover:border-outline-variant/20 hover:shadow-2xl transition-all duration-300">
              <div className="relative w-20 h-20 mb-6">
                <img className="w-full h-full object-cover rounded-full" data-alt="close-up portrait of a professional man with a short beard against a neutral architectural background with soft natural light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUPV6novo6FcLTLq-VKq1D3k2jxRbLkYHz78vDd6Uc-p0RIY2VDiegNs7Kd1HM76nDr7psZOagvVzsspCrM9vxSyOL9C4Kl7ZBREM_D2uVRA3qciolcbA_WN9KSq5yYZvoR6g6tHLQKDj1rYHxm7vnO-DfXRezgLHUeZiSDxzUaPMkihMORLQIFD_PQD_a-7G1lpsjZ7vVTKMVGq48I5n09Wp-w53jMV1k0SD3y3WzRi7cOKMfKwpCFWn42asI2KXKrC0Cx_4eiAhA" alt="Marcus Chen" />
                <span className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></span>
              </div>
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-headline text-xl">Marcus Chen</h4>
                  <span className="material-symbols-outlined text-primary text-base" data-weight="fill">verified</span>
                </div>
                <p className="text-sm text-on-surface-variant">Full Stack Developer</p>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-6">
                <span className="px-2 py-0.5 bg-surface-container text-[10px] font-bold uppercase rounded">React</span>
                <span className="px-2 py-0.5 bg-surface-container text-[10px] font-bold uppercase rounded">Rust</span>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10">
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="material-symbols-outlined text-primary text-xs" data-weight="fill">star</span>
                    <span className="font-mono text-sm font-bold">5.0</span>
                  </div>
                  <p className="font-mono text-xs text-outline font-bold">$85/hr</p>
                </div>
                <button className="bg-surface-container-high text-primary px-4 py-2 rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-all">View Profile</button>
              </div>
            </div>
            {/* Card 3 */}
            <div className="group bg-surface-container-lowest rounded-2xl p-6 border border-transparent hover:border-outline-variant/20 hover:shadow-2xl transition-all duration-300">
              <div className="relative w-20 h-20 mb-6">
                <img className="w-full h-full object-cover rounded-full" data-alt="professional portrait of a confident woman in a modern office interior with soft blur background and professional lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBODq9n095d_1sPL2J3_wQpe_5EmEajLvNgdXax9HafvPCNcTs8vZJaK09HH8swWEP8GsRpqnm1_nBOA4xCpvg3PKJB53m_cOCu1KONNJ8hHreUqLomurf5kdbtKLdrR1OHkDPKOpc0u2iHUNhqQ9aelbrjhiHZa4x9gP5q50NrpYP6JXZLxmRy60IS6FfZivB80msO9YiF2lRsQh-14xekWVLn2-EG0WEBpaOG1X2azfGc2KQxkeAq--4yakYtdpripzYv_U9jSXk3" alt="Sasha Petrov" />
                <span className="absolute bottom-0 right-0 w-5 h-5 bg-surface-container-high border-4 border-white rounded-full"></span>
              </div>
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-headline text-xl">Sasha Petrov</h4>
                  <span className="material-symbols-outlined text-primary text-base" data-weight="fill">verified</span>
                </div>
                <p className="text-sm text-on-surface-variant">Motion Designer</p>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-6">
                <span className="px-2 py-0.5 bg-surface-container text-[10px] font-bold uppercase rounded">After Effects</span>
                <span className="px-2 py-0.5 bg-surface-container text-[10px] font-bold uppercase rounded">3D</span>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10">
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="material-symbols-outlined text-primary text-xs" data-weight="fill">star</span>
                    <span className="font-mono text-sm font-bold">4.8</span>
                  </div>
                  <p className="font-mono text-xs text-outline font-bold">$60/hr</p>
                </div>
                <button className="bg-surface-container-high text-primary px-4 py-2 rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-all">View Profile</button>
              </div>
            </div>
            {/* Card 4 */}
            <div className="group bg-surface-container-lowest rounded-2xl p-6 border border-transparent hover:border-outline-variant/20 hover:shadow-2xl transition-all duration-300">
              <div className="relative w-20 h-20 mb-6">
                <img className="w-full h-full object-cover rounded-full" data-alt="executive male professional portrait in business attire with elegant blurred city office background and sharp focus" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-FH-7kdGGTgqdBVbfz7ChF2Q9GzNdSsVT4peFWJ928sb4dtCsN8a2Gfc1Dod33Z0WBUqceDk6iRRnysTk3CDbwvF36QlCNdvF5COHwSvp-dl9xBolcXPqcNFuOatUWR5bMV77UGiikDW4OhS5AALqHHTQHQ8lss7GP68JW4Wk4gAGu4mLMEwqX-ypo5VfxRzpX4BZgDnA8dMUCpADpll3veH9-TSMIeL7hgC7fsd_X9eE1LpKG4Reiov5UbKCrSbr6050vFM3a3a8" alt="Jordan Reed" />
                <span className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></span>
              </div>
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-headline text-xl">Jordan Reed</h4>
                  <span className="material-symbols-outlined text-primary text-base" data-weight="fill">verified</span>
                </div>
                <p className="text-sm text-on-surface-variant">Marketing Strategist</p>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-6">
                <span className="px-2 py-0.5 bg-surface-container text-[10px] font-bold uppercase rounded">Ads</span>
                <span className="px-2 py-0.5 bg-surface-container text-[10px] font-bold uppercase rounded">CRO</span>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10">
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="material-symbols-outlined text-primary text-xs" data-weight="fill">star</span>
                    <span className="font-mono text-sm font-bold">4.9</span>
                  </div>
                  <p className="font-mono text-xs text-outline font-bold">$120/hr</p>
                </div>
                <button className="bg-surface-container-high text-primary px-4 py-2 rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-all">View Profile</button>
              </div>
            </div>
            {/* Card 5 */}
            <div className="group bg-surface-container-lowest rounded-2xl p-6 border border-transparent hover:border-outline-variant/20 hover:shadow-2xl transition-all duration-300">
              <div className="relative w-20 h-20 mb-6">
                <img className="w-full h-full object-cover rounded-full" data-alt="professional woman portrait with soft natural lighting and warm skin tones against a minimal high-end interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADXtg4iZ-3C6mGsnYC4pGnVA5cxZfk82bwRIvyEKi3PmmtRXOHZXOaGO60vW2pym0_sI0wL9TsNxQKpmm5KowyuohUNfmLLd9qHX_MWJAV9jmbvVE1gSGJkhbJKGnSJ892X3f7EjLy-X4R-IALScjZP26UOlvl_m8fU95nYZ-062h8p8mg9s7_Qx2Ylav1sZ-y_-5v-tcJVLlpwvUt9b-bypbMqzWXNq125-rCbpBgYhBwYMvYqEO2MQ0RJvQozUfS4RE4-zvkU81c" alt="Lila Moss" />
                <span className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></span>
              </div>
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-headline text-xl">Lila Moss</h4>
                  <span className="material-symbols-outlined text-primary text-base" data-weight="fill">verified</span>
                </div>
                <p className="text-sm text-on-surface-variant">UI/UX Designer</p>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-6">
                <span className="px-2 py-0.5 bg-surface-container text-[10px] font-bold uppercase rounded">Product</span>
                <span className="px-2 py-0.5 bg-surface-container text-[10px] font-bold uppercase rounded">Mobile</span>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10">
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="material-symbols-outlined text-primary text-xs" data-weight="fill">star</span>
                    <span className="font-mono text-sm font-bold">5.0</span>
                  </div>
                  <p className="font-mono text-xs text-outline font-bold">$75/hr</p>
                </div>
                <button className="bg-surface-container-high text-primary px-4 py-2 rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-all">View Profile</button>
              </div>
            </div>
            {/* Card 6 */}
            <div className="group bg-surface-container-lowest rounded-2xl p-6 border border-transparent hover:border-outline-variant/20 hover:shadow-2xl transition-all duration-300">
              <div className="relative w-20 h-20 mb-6">
                <img className="w-full h-full object-cover rounded-full" data-alt="candid style professional portrait of a man in casual attire with modern lighting and high-end aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCN2YNbeIZ90VgZsPp-dFucYHYquXIB-WmVET3O_pElXa1W-tCvd1qXNWhQFVq3eVsly4BkCVuz7eXSBbxV92x-pZOb14jFNjWo6hrOO5XN1Juo2c2Aufzl6016omVWzGQeJr8x_188NabY-1hCZwqokRtYfPvtdOdaw4yZqqH9QguUDEaKu4H_jSt5b3UCcJ4FATJ6hacMwV12KVW2kI_1siABDMoGmODMy5nMf5iJhrjiJKQ-u0sECAR4u7aI5i3fQqxeBdSSUhVl" alt="Tobias Grau" />
                <span className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></span>
              </div>
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-headline text-xl">Tobias Grau</h4>
                  <span className="material-symbols-outlined text-primary text-base" data-weight="fill">verified</span>
                </div>
                <p className="text-sm text-on-surface-variant">Senior Copywriter</p>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-6">
                <span className="px-2 py-0.5 bg-surface-container text-[10px] font-bold uppercase rounded">B2B</span>
                <span className="px-2 py-0.5 bg-surface-container text-[10px] font-bold uppercase rounded">Content</span>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10">
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="material-symbols-outlined text-primary text-xs" data-weight="fill">star</span>
                    <span className="font-mono text-sm font-bold">4.7</span>
                  </div>
                  <p className="font-mono text-xs text-outline font-bold">$55/hr</p>
                </div>
                <button className="bg-surface-container-high text-primary px-4 py-2 rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-all">View Profile</button>
              </div>
            </div>
          </div>
          
          {/* Pagination */}
          <div className="mt-16 flex justify-center items-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant/20 hover:bg-surface-container-low transition-colors">
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white font-mono text-sm font-bold">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low font-mono text-sm">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low font-mono text-sm">3</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low font-mono text-sm">4</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low font-mono text-sm">5</button>
            <span className="px-2 text-outline">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low font-mono text-sm">24</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant/20 hover:bg-surface-container-low transition-colors">
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
