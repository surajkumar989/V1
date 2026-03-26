import React from "react";

export default function PricingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#111111] overflow-hidden py-24 md:py-32 border-b border-white/10">
        <div className="absolute inset-0 dot-pattern opacity-30"></div>
        <div className="max-w-4xl mx-auto text-center px-6">
          <h1 className="font-headline text-5xl md:text-7xl text-white mb-6 leading-tight">Simple, Transparent Pricing</h1>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-12">
            Whether you&apos;re an individual freelancer or a global enterprise, we have a plan designed to accelerate your growth.
          </p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="text-sm font-semibold text-white">Monthly</span>
            <button className="relative w-14 h-8 bg-white/20 rounded-full p-1 transition-colors hover:bg-white/30">
              <div className="absolute right-1 w-6 h-6 bg-white rounded-full"></div>
            </button>
            <div className="flex flex-col items-start">
              <span className="text-sm font-semibold text-white">Annually</span>
              <span className="text-[10px] bg-white text-black px-2 py-0.5 rounded font-bold uppercase tracking-wider">Save 20%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* STARTER */}
          <div className="bg-surface-container-low rounded-xl p-8 flex flex-col h-full hover:bg-surface-container transition-colors duration-300">
            <div className="mb-8">
              <h3 className="font-headline text-2xl text-on-surface mb-2">STARTER</h3>
              <p className="text-on-surface-variant text-sm mb-6">For individuals starting their journey.</p>
              <div className="flex items-baseline gap-1 font-mono text-4xl font-bold text-on-surface">
                <span>$0</span>
                <span className="text-base font-normal text-on-surface-variant font-body">/mo</span>
              </div>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center gap-3 text-sm text-on-surface">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                Up to 5 job applications / mo
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                Standard profile listing
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface-variant/60">
                <span className="material-symbols-outlined text-outline-variant text-lg">horizontal_rule</span>
                Basic analytics
              </li>
            </ul>
            <button className="w-full py-3 px-6 rounded-lg border-2 border-on-surface text-on-surface font-bold hover:bg-on-surface hover:text-surface transition-all">
              Get Started Free
            </button>
          </div>

          {/* PRO (Highlighted) */}
          <div className="bg-surface-container-lowest rounded-xl p-8 flex flex-col h-full border-t-4 border-primary relative shadow-[0_32px_64px_-12px_rgba(140,113,104,0.12)] -mt-4 md:-mt-8">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="bg-primary text-on-primary text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">Most Popular</span>
            </div>
            <div className="mb-8">
              <h3 className="font-headline text-2xl text-on-surface mb-2">PRO</h3>
              <p className="text-on-surface-variant text-sm mb-6">For professionals scaling their work.</p>
              <div className="flex items-baseline gap-1 font-mono text-4xl font-bold text-on-surface">
                <span>$49</span>
                <span className="text-base font-normal text-on-surface-variant font-body">/mo</span>
              </div>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center gap-3 text-sm text-on-surface">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                Unlimited job applications
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                AI Talent Matching engine
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                Advanced performance analytics
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                Priority support (24h response)
              </li>
            </ul>
            <button className="w-full py-4 px-6 rounded-lg bg-primary text-on-primary font-bold hover:bg-primary-container transition-all flex items-center justify-center gap-2 group">
              Start Free Trial 
              <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
            </button>
          </div>

          {/* ENTERPRISE */}
          <div className="bg-surface-container-low rounded-xl p-8 flex flex-col h-full hover:bg-surface-container transition-colors duration-300">
            <div className="mb-8">
              <h3 className="font-headline text-2xl text-on-surface mb-2">ENTERPRISE</h3>
              <p className="text-on-surface-variant text-sm mb-6">Custom solutions for large teams.</p>
              <div className="flex items-baseline gap-1 font-mono text-4xl font-bold text-on-surface">
                <span>Custom</span>
              </div>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center gap-3 text-sm text-on-surface">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                SSO &amp; SAML integration
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                Dedicated account manager
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                Custom contract &amp; invoicing
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                Unlimited workspace members
              </li>
            </ul>
            <button className="w-full py-3 px-6 rounded-lg border-2 border-on-surface text-on-surface font-bold hover:bg-on-surface hover:text-surface transition-all flex items-center justify-center gap-2 group">
              Talk to Sales
              <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
            </button>
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 overflow-x-auto no-scrollbar">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-4 items-end mb-8 sticky top-[68px] bg-surface-container-low z-40 py-4">
              <div className="pr-8">
                <h2 className="font-headline text-3xl text-on-surface">Plan Features</h2>
              </div>
              <div className="text-center font-bold text-on-surface">STARTER</div>
              <div className="text-center font-bold text-primary">PRO</div>
              <div className="text-center font-bold text-on-surface">ENTERPRISE</div>
            </div>
            
            {/* Category: Jobs & Posting */}
            <div className="space-y-1 mb-12">
              <div className="bg-surface-container-high/50 px-4 py-2 text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-4">Jobs &amp; Posting</div>
              <div className="grid grid-cols-4 items-center py-4 px-4 border-b border-outline-variant/10">
                <div className="text-sm font-medium">Monthly Postings</div>
                <div className="text-center text-sm">3 Jobs</div>
                <div className="text-center text-sm font-bold">Unlimited</div>
                <div className="text-center text-sm font-bold">Unlimited</div>
              </div>
              <div className="grid grid-cols-4 items-center py-4 px-4 border-b border-outline-variant/10">
                <div className="text-sm font-medium">Featured Listings</div>
                <div className="text-center"><span className="material-symbols-outlined text-outline-variant">horizontal_rule</span></div>
                <div className="text-center"><span className="material-symbols-outlined text-primary">check</span></div>
                <div className="text-center"><span className="material-symbols-outlined text-primary">check</span></div>
              </div>
            </div>

            {/* Category: Talent & Matching */}
            <div className="space-y-1 mb-12">
              <div className="bg-surface-container-high/50 px-4 py-2 text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-4">Talent &amp; Matching</div>
              <div className="grid grid-cols-4 items-center py-4 px-4 border-b border-outline-variant/10">
                <div className="text-sm font-medium">Search Filters</div>
                <div className="text-center text-sm">Basic</div>
                <div className="text-center text-sm">Advanced</div>
                <div className="text-center text-sm">Custom</div>
              </div>
              <div className="grid grid-cols-4 items-center py-4 px-4 border-b border-outline-variant/10">
                <div className="text-sm font-medium">AI Talent Recommendations</div>
                <div className="text-center"><span className="material-symbols-outlined text-outline-variant">horizontal_rule</span></div>
                <div className="text-center"><span className="material-symbols-outlined text-primary">check</span></div>
                <div className="text-center"><span className="material-symbols-outlined text-primary">check</span></div>
              </div>
            </div>

            {/* Category: Collaboration */}
            <div className="space-y-1 mb-12">
              <div className="bg-surface-container-high/50 px-4 py-2 text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-4">Collaboration</div>
              <div className="grid grid-cols-4 items-center py-4 px-4 border-b border-outline-variant/10">
                <div className="text-sm font-medium">Shared Workspaces</div>
                <div className="text-center text-sm">1</div>
                <div className="text-center text-sm">5</div>
                <div className="text-center text-sm">Unlimited</div>
              </div>
              <div className="grid grid-cols-4 items-center py-4 px-4 border-b border-outline-variant/10">
                <div className="text-sm font-medium">Role-based Permissions</div>
                <div className="text-center"><span className="material-symbols-outlined text-outline-variant">horizontal_rule</span></div>
                <div className="text-center"><span className="material-symbols-outlined text-primary">check</span></div>
                <div className="text-center"><span className="material-symbols-outlined text-primary">check</span></div>
              </div>
            </div>

            {/* Category: Support & Security */}
            <div className="space-y-1">
              <div className="bg-surface-container-high/50 px-4 py-2 text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-4">Support &amp; Security</div>
              <div className="grid grid-cols-4 items-center py-4 px-4 border-b border-outline-variant/10">
                <div className="text-sm font-medium">SLA Support</div>
                <div className="text-center text-sm">48h</div>
                <div className="text-center text-sm font-bold">24h</div>
                <div className="text-center text-sm font-bold">1h Priority</div>
              </div>
              <div className="grid grid-cols-4 items-center py-4 px-4 border-b border-outline-variant/10">
                <div className="text-sm font-medium">Single Sign-On (SSO)</div>
                <div className="text-center"><span className="material-symbols-outlined text-outline-variant">horizontal_rule</span></div>
                <div className="text-center"><span className="material-symbols-outlined text-outline-variant">horizontal_rule</span></div>
                <div className="text-center"><span className="material-symbols-outlined text-primary">check</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 max-w-4xl mx-auto px-6">
        <h2 className="font-headline text-4xl text-on-surface mb-16 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="group border-b border-outline-variant/20 py-6">
            <button className="flex w-full items-center justify-between text-left">
              <span className="text-lg font-bold text-on-surface">Can I change my plan later?</span>
              <span className="material-symbols-outlined text-primary transition-transform group-hover:rotate-180">add</span>
            </button>
            <div className="mt-4 hidden text-on-surface-variant leading-relaxed">
              Yes, you can upgrade or downgrade your plan at any time. Changes are applied immediately, and your billing will be prorated.
            </div>
          </div>
          <div className="group border-b border-outline-variant/20 py-6">
            <button className="flex w-full items-center justify-between text-left">
              <span className="text-lg font-bold text-on-surface">What payment methods do you accept?</span>
              <span className="material-symbols-outlined text-primary">add</span>
            </button>
          </div>
          <div className="group border-b border-outline-variant/20 py-6">
            <button className="flex w-full items-center justify-between text-left">
              <span className="text-lg font-bold text-on-surface">How does the 14-day free trial work?</span>
              <span className="material-symbols-outlined text-primary">add</span>
            </button>
          </div>
          <div className="group border-b border-outline-variant/20 py-6">
            <button className="flex w-full items-center justify-between text-left">
              <span className="text-lg font-bold text-on-surface">Is there a discount for non-profits?</span>
              <span className="material-symbols-outlined text-primary">add</span>
            </button>
          </div>
          <div className="group border-b border-outline-variant/20 py-6">
            <button className="flex w-full items-center justify-between text-left">
              <span className="text-lg font-bold text-on-surface">How secure is Veritas with my data?</span>
              <span className="material-symbols-outlined text-primary">add</span>
            </button>
          </div>
          <div className="group border-b border-outline-variant/20 py-6">
            <button className="flex w-full items-center justify-between text-left">
              <span className="text-lg font-bold text-on-surface">Do you offer onboarding assistance?</span>
              <span className="material-symbols-outlined text-primary">add</span>
            </button>
          </div>
          <div className="group border-b border-outline-variant/20 py-6">
            <button className="flex w-full items-center justify-between text-left">
              <span className="text-lg font-bold text-on-surface">Can I cancel my subscription anytime?</span>
              <span className="material-symbols-outlined text-primary">add</span>
            </button>
          </div>
          <div className="group border-b border-outline-variant/20 py-6">
            <button className="flex w-full items-center justify-between text-left">
              <span className="text-lg font-bold text-on-surface">What happens to my data if I cancel?</span>
              <span className="material-symbols-outlined text-primary">add</span>
            </button>
          </div>
        </div>
      </section>

      {/* Talk to Sales CTA */}
      <section className="mb-24 px-6 max-w-7xl mx-auto">
        <div className="bg-on-surface rounded-2xl p-12 md:p-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary rounded-full blur-[100px]"></div>
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary-container rounded-full blur-[80px]"></div>
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h2 className="font-headline text-4xl text-surface mb-4">Talk to Sales</h2>
              <p className="text-outline-variant text-lg">Looking for a tailored solution for your organization? Let&apos;s discuss how Veritas can help scale your creative workforce.</p>
            </div>
            <button className="bg-primary text-on-primary font-bold px-10 py-5 rounded-lg hover:bg-primary-container transition-all flex items-center gap-3 shadow-xl whitespace-nowrap">
              Schedule a Demo
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
