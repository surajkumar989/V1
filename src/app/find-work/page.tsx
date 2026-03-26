import React from "react";

export default function FindWorkPage() {
  return (
    <>
      <header className="relative bg-[#111111] overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 dot-pattern opacity-30"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[100px] rounded-bl-full"></div>
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 bg-surface-container-high/20 text-surface-container-highest text-xs font-mono tracking-widest uppercase mb-6 rounded border border-white/10">
              FOR TALENT
            </span>
            <h1 className="font-headline text-5xl md:text-6xl text-white mb-6 leading-tight">
              Work on Your Terms
            </h1>
            <p className="text-[#e0bfb4] text-lg mb-10 max-w-xl font-body">
              Discover high-paying projects from vetted startups and enterprise teams. Apply directly, set your rates, and get paid securely.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="relative flex-grow max-w-md">
                <input className="w-full h-14 pl-12 pr-4 bg-[#1b1b1b] border-outline-variant/20 rounded-lg text-white placeholder:text-outline focus:ring-primary focus:border-primary" placeholder="Job title, keywords, or company..." type="text" />
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
              </div>
              <button className="h-14 px-8 bg-primary text-on-primary rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-primary-container transition-all">
                Find Jobs
              </button>
            </div>
            <div className="flex gap-6 items-center border-t border-white/10 pt-6 mt-6 max-w-xl">
              <div className="text-white">
                <p className="font-headline text-2xl text-primary-fixed-dim">12,400+</p>
                <p className="text-xs font-mono uppercase text-outline">Active Jobs</p>
              </div>
              <div className="h-10 w-px bg-white/10"></div>
              <div className="text-white">
                <p className="font-headline text-2xl text-primary-fixed-dim">$3.5B+</p>
                <p className="text-xs font-mono uppercase text-outline">Paid to Talent</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-16 flex gap-12 bg-surface">
        <aside className="w-[280px] flex-shrink-0 hidden lg:block">
          <div className="sticky top-[100px]">
            <div className="flex justify-between items-baseline mb-8">
              <h3 className="font-headline text-2xl text-on-surface">Job Filters</h3>
              <button className="text-primary font-bold text-xs uppercase tracking-wider hover:underline">Clear All</button>
            </div>
            <div className="mb-10">
              <p className="font-bold text-sm text-on-surface-variant uppercase tracking-widest mb-4">Project Type</p>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input defaultChecked className="w-4 h-4 text-primary focus:ring-primary/20 border-outline-variant" name="project_type" type="radio" />
                  <span className="text-sm text-on-surface group-hover:text-primary transition-colors">All Projects</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-4 h-4 text-primary focus:ring-primary/20 border-outline-variant" name="project_type" type="radio" />
                  <span className="text-sm text-on-surface group-hover:text-primary transition-colors">Hourly Contract</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="w-4 h-4 text-primary focus:ring-primary/20 border-outline-variant" name="project_type" type="radio" />
                  <span className="text-sm text-on-surface group-hover:text-primary transition-colors">Fixed-Price</span>
                </label>
              </div>
            </div>
            <div className="mb-10">
              <p className="font-bold text-sm text-on-surface-variant uppercase tracking-widest mb-4">Experience Level</p>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input className="w-4 h-4 text-primary rounded border-outline-variant focus:ring-primary/20" type="checkbox" />
                  <div className="flex flex-col">
                    <span className="text-sm text-on-surface font-semibold">Entry Level</span>
                    <span className="text-[10px] text-on-surface-variant bg-surface-container px-1 rounded self-start mt-0.5">$ - $$</span>
                  </div>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input className="w-4 h-4 text-primary rounded border-outline-variant focus:ring-primary/20" type="checkbox" />
                  <div className="flex flex-col">
                    <span className="text-sm text-on-surface font-semibold">Intermediate</span>
                    <span className="text-[10px] text-on-surface-variant bg-surface-container px-1 rounded self-start mt-0.5">$$ - $$$</span>
                  </div>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input className="w-4 h-4 text-primary rounded border-outline-variant focus:ring-primary/20" type="checkbox" />
                  <div className="flex flex-col">
                    <span className="text-sm text-on-surface font-semibold">Expert</span>
                    <span className="text-[10px] text-on-surface-variant bg-surface-container px-1 rounded self-start mt-0.5">$$$ - $$$$</span>
                  </div>
                </label>
              </div>
            </div>
            <div className="mb-10">
              <p className="font-bold text-sm text-on-surface-variant uppercase tracking-widest mb-4">Client History</p>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input className="w-4 h-4 text-primary rounded border-outline-variant focus:ring-primary/20" type="checkbox" />
                  <span className="text-sm text-on-surface flex items-center gap-1">Payment Verified <span className="material-symbols-outlined text-primary text-[14px]" data-weight="fill">verified</span></span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input className="w-4 h-4 text-primary rounded border-outline-variant focus:ring-primary/20" type="checkbox" />
                  <span className="text-sm text-on-surface">Previous Hires (10+)</span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex-grow">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-outline-variant/10">
            <div className="flex gap-4">
              <button className="font-headline text-lg text-primary border-b-2 border-primary pb-4">My Feed</button>
              <button className="font-headline text-lg text-on-surface-variant hover:text-on-surface pb-4 transition-colors">Saved Jobs (12)</button>
              <button className="font-headline text-lg text-on-surface-variant hover:text-on-surface pb-4 transition-colors">Recent Searches</button>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-on-surface-variant uppercase font-bold tracking-widest hidden sm:block">Sort by:</span>
              <select className="border-none bg-surface-container-low text-sm font-bold rounded-lg px-4 py-2 focus:ring-primary/10 outline-none">
                <option>Newest</option>
                <option>Budget: High to Low</option>
                <option>Relevance</option>
              </select>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-surface-container-lowest rounded-2xl p-8 border border-outline-variant/20 hover:border-primary/30 hover:shadow-xl transition-all group cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-headline text-on-surface group-hover:text-primary transition-colors mb-2">Senior Product Designer for FinTech App Redesign</h3>
                  <p className="text-sm text-on-surface-variant mb-4">Posted 2 hours ago</p>
                </div>
                <button className="text-outline hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="flex items-center gap-1 text-sm font-bold text-on-surface"><span className="material-symbols-outlined text-base">schedule</span> Hourly: $80 - $120</span>
                <span className="flex items-center gap-1 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-base">work</span> Expert</span>
                <span className="flex items-center gap-1 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-base">date_range</span> 3-6 Months</span>
                <span className="flex items-center gap-1 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-base">schedule_clock</span> 20-30 hrs/week</span>
              </div>
              <p className="text-on-surface leading-relaxed mb-6 line-clamp-3">
                We are looking for a Senior Product Designer to lead the redesign of our core mobile application. You will work closely with our product managers and engineering team to establish a new design system and improve user flows for high-volume traders. Experience in FinTech is a prerequisite.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 bg-surface-container rounded-full text-xs font-bold text-on-surface">Figma</span>
                <span className="px-3 py-1 bg-surface-container rounded-full text-xs font-bold text-on-surface">FinTech</span>
                <span className="px-3 py-1 bg-surface-container rounded-full text-xs font-bold text-on-surface">Mobile App Design</span>
                <span className="px-3 py-1 bg-surface-container rounded-full text-xs font-bold text-on-surface">Design Systems</span>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-xs font-bold text-on-surface">
                    <span className="material-symbols-outlined text-primary text-base" data-weight="fill">verified</span> Payment Verified
                  </div>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-base">star</span> 4.9 (24 Reviews)
                  </div>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-base">location_on</span> United States
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="px-6 py-2 bg-primary text-white rounded-lg font-bold text-sm hover:bg-primary-container transition-all">Apply Now</button>
                </div>
              </div>
            </div>
            
            <div className="bg-surface-container-lowest rounded-2xl p-8 border border-outline-variant/20 hover:border-primary/30 hover:shadow-xl transition-all group cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-headline text-on-surface group-hover:text-primary transition-colors mb-2">Full-Stack React & Node.js Developer Needed for SaaS MVP</h3>
                  <p className="text-sm text-on-surface-variant mb-4">Posted 5 hours ago</p>
                </div>
                <button className="text-outline hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="flex items-center gap-1 text-sm font-bold text-on-surface"><span className="material-symbols-outlined text-base">sell</span> Fixed-Price: $15,000</span>
                <span className="flex items-center gap-1 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-base">work</span> Intermediate</span>
                <span className="flex items-center gap-1 text-sm text-on-surface-variant"><span className="material-symbols-outlined text-base">date_range</span> 1-3 Months</span>
              </div>
              <p className="text-on-surface leading-relaxed mb-6 line-clamp-3">
                Seeking a highly skilled Full-Stack Developer to build a B2B SaaS MVP from scratch. We have high-fidelity Figma designs ready and need someone who can architect the database, build the backend APIs in Node.js, and create a responsive frontend using React and Tailwind CSS.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 bg-surface-container rounded-full text-xs font-bold text-on-surface">React</span>
                <span className="px-3 py-1 bg-surface-container rounded-full text-xs font-bold text-on-surface">Node.js</span>
                <span className="px-3 py-1 bg-surface-container rounded-full text-xs font-bold text-on-surface">PostgreSQL</span>
                <span className="px-3 py-1 bg-surface-container rounded-full text-xs font-bold text-on-surface">Tailwind CSS</span>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-xs font-bold text-on-surface">
                    <span className="material-symbols-outlined text-primary text-base" data-weight="fill">verified</span> Payment Verified
                  </div>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-base">star</span> 5.0 (4 Reviews)
                  </div>
                  <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-base">location_on</span> United Kingdom
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="px-6 py-2 bg-primary text-white rounded-lg font-bold text-sm hover:bg-primary-container transition-all">Apply Now</button>
                </div>
              </div>
            </div>

          </div>
          <div className="mt-12 text-center">
            <button className="px-8 py-3 bg-surface-container-high rounded-lg text-primary font-bold hover:bg-surface-container transition-colors">Load More Jobs</button>
          </div>
        </section>
      </main>
    </>
  );
}
