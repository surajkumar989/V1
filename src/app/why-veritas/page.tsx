import React from "react";

export default function WhyVeritasPage() {
  return (
    <>
      {/* Hero */}
      <header className="relative bg-[#111111] overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 dot-pattern opacity-30"></div>
        <div className="max-w-4xl mx-auto px-8 relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 bg-white/10 text-white text-xs font-mono tracking-widest uppercase mb-8 rounded-full border border-white/20">
            OUR MANIFESTO
          </span>
          <h1 className="font-headline text-5xl md:text-7xl text-white mb-8 leading-tight">
            The Marketplace for the <br />
            <span className="text-white/80">Modern Internet.</span>
          </h1>
          <p className="text-white/70 text-xl mb-12 font-body max-w-2xl mx-auto leading-relaxed">
            We built Veritas because we were tired of sifting through thousands of mediocre profiles to find one decent designer. Hiring should feel like magic, not a chore.
          </p>
          <button className="px-8 py-4 bg-primary text-on-primary rounded-lg font-bold hover:bg-primary-container transition-all">
            Join the Network
          </button>
        </div>
      </header>

      {/* The Problem vs Solution */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-headline text-center mb-16 text-on-surface">A New Standard for Freelance</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="p-10 bg-surface-container-lowest rounded-2xl border border-error/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-error"></div>
              <p className="font-mono text-xs uppercase tracking-widest text-error font-bold mb-6">The Old Way</p>
              <h3 className="text-2xl font-headline mb-4 text-on-surface">Quantity over Quality</h3>
              <ul className="space-y-4 text-on-surface-variant">
                <li className="flex gap-3"><span className="material-symbols-outlined text-error">close</span> Open marketplaces flooded with spam proposals.</li>
                <li className="flex gap-3"><span className="material-symbols-outlined text-error">close</span> Unverified skills and fake portfolios.</li>
                <li className="flex gap-3"><span className="material-symbols-outlined text-error">close</span> Hidden fees and complicated escrow processes.</li>
                <li className="flex gap-3"><span className="material-symbols-outlined text-error">close</span> Disjointed communication across email, Slack, and Zoom.</li>
              </ul>
            </div>
            
            <div className="p-10 bg-[#111111] text-white rounded-2xl border border-primary/20 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-tertiary"></div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary-fixed-dim font-bold mb-6">The Veritas Way</p>
              <h3 className="text-2xl font-headline mb-4">Editorial-Grade Talent</h3>
              <ul className="space-y-4 text-surface-container-highest">
                <li className="flex gap-3"><span className="material-symbols-outlined text-primary-fixed-dim" data-weight="fill">check_circle</span> Top 3% of talent, rigorously vetted by industry experts.</li>
                <li className="flex gap-3"><span className="material-symbols-outlined text-primary-fixed-dim" data-weight="fill">check_circle</span> Authentic portfolios and verified past client reviews.</li>
                <li className="flex gap-3"><span className="material-symbols-outlined text-primary-fixed-dim" data-weight="fill">check_circle</span> Transparent pricing with a flat connection fee.</li>
                <li className="flex gap-3"><span className="material-symbols-outlined text-primary-fixed-dim" data-weight="fill">check_circle</span> Built-in collaborative workspace for files and chat.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Quality Section */}
      <section className="py-24 bg-surface relative">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="aspect-square bg-surface-container rounded-3xl overflow-hidden relative border border-outline-variant/20 shadow-xl p-8 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary text-5xl" data-weight="fill">diamond</span>
              </div>
              <h4 className="text-2xl font-headline text-on-surface mb-2">The Golden Ticket</h4>
              <p className="text-on-surface-variant text-sm mb-6 max-w-xs">Our invite-only screening process ensures every freelancer on Veritas represents the pinnacle of their craft.</p>
              <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                <div className="w-[3%] h-full bg-primary relative">
                  <span className="absolute -top-6 right-0 text-[10px] font-bold text-primary font-mono bg-primary/10 px-1 rounded">3% Acceptance</span>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-headline text-on-surface mb-8 leading-tight">Trust is our currency.</h2>
            <p className="text-on-surface-variant text-lg mb-8 leading-relaxed">
              In a world where generative AI can fake a portfolio in seconds, human verification is more important than ever. 
              We manually review every application, conduct peer technical assessments, and verify identities before anyone can list their services.
            </p>
            <div className="flex flex-col gap-6">
              <div className="p-6 bg-surface-container-lowest rounded-xl border border-outline-variant/20">
                <div className="flex items-center gap-4 mb-2">
                  <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">psychology</span>
                  <h4 className="font-bold text-on-surface">Peer-Reviewed Skills</h4>
                </div>
                <p className="text-sm text-on-surface-variant pl-14">Senior developers review developers. Creative directors review designers. No algorithmic guessing.</p>
              </div>
              <div className="p-6 bg-surface-container-lowest rounded-xl border border-outline-variant/20">
                <div className="flex items-center gap-4 mb-2">
                  <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">verified_user</span>
                  <h4 className="font-bold text-on-surface">Identity & Background</h4>
                </div>
                <p className="text-sm text-on-surface-variant pl-14">Enterprise-grade KYC checks prevent impersonation and fraud before they happen.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-[#1b1b1b] text-center relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-20"></div>
        <div className="max-w-2xl mx-auto px-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-headline text-white mb-6">Ready for better work?</h2>
          <p className="text-surface-container-highest text-lg mb-10 opacity-80">
            Whether you&apos;re hiring for a critical project or looking for your next big client, Veritas is where top talent thrives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary text-on-primary rounded-lg font-bold hover:bg-primary-container transition-all">
              I want to hire
            </button>
            <button className="px-8 py-4 bg-transparent border border-outline-variant/30 text-white rounded-lg font-bold hover:bg-white/5 transition-all">
              I want to work
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
