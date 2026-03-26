import React from "react";

export default function EnterpriseSolutionsPage() {
  return (
    <>
      <header className="relative bg-[#111111] overflow-hidden py-24 md:py-32 flex items-center min-h-[80vh]">
        <div className="absolute inset-0 dot-pattern opacity-30"></div>
        <div className="max-w-7xl mx-auto px-8 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-3 py-1 bg-primary/20 text-primary-fixed-dim text-xs font-mono tracking-widest uppercase mb-6 rounded border border-primary/30">
              VERITAS ENTERPRISE
            </span>
            <h1 className="font-headline text-5xl md:text-7xl text-white mb-8 leading-tight">
              Scale Your Workforce, <br/><span className="text-outline-variant">Instantly.</span>
            </h1>
            <p className="text-surface-container-highest text-xl mb-10 max-w-xl font-body leading-relaxed opacity-80">
              A dedicated talent ecosystem for Fortune 500s and hyper-growth startups. Access bespoke teams, consolidated billing, and white-glove compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-primary text-on-primary rounded-lg font-bold hover:bg-primary-container transition-all flex items-center justify-center gap-2">
                Contact Sales <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
              <button className="px-8 py-4 bg-transparent border border-outline-variant/30 text-white rounded-lg font-bold hover:bg-white/5 transition-all text-center">
                Download Brief
              </button>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Decorative elements representing scalability */}
              <div className="absolute top-10 left-10 w-full h-full border border-white/10 rounded-2xl rotate-3"></div>
              <div className="absolute top-5 left-5 w-full h-full border border-primary/20 rounded-2xl -rotate-2"></div>
              <div className="absolute top-0 left-0 w-full h-full bg-[#1b1b1b] rounded-2xl p-8 shadow-2xl overflow-hidden">
                <div className="h-2 w-full bg-gradient-to-r from-primary via-secondary to-tertiary mb-8 rounded-full"></div>
                <h3 className="text-2xl font-headline text-white mb-6">Talent Velocity</h3>
                <div className="space-y-4">
                  <div className="flex items-end gap-3 h-24 border-b border-white/10 pb-2">
                    <div className="w-1/4 bg-surface-container-low h-[30%] rounded-t"></div>
                    <div className="w-1/4 bg-surface-container-highest h-[60%] rounded-t"></div>
                    <div className="w-1/4 bg-primary-fixed-dim h-[85%] rounded-t"></div>
                    <div className="w-1/4 bg-primary h-[100%] rounded-t shadow-[0_0_15px_rgba(164,55,0,0.5)]"></div>
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-outline uppercase">
                    <span>Q1</span>
                    <span>Q2</span>
                    <span>Q3</span>
                    <span className="text-primary-fixed-dim font-bold">Q4 (Enterprise)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-headline text-on-surface mb-6">Built for Complexity</h2>
            <p className="text-lg text-on-surface-variant">Standard marketplaces break at scale. We engineered Veritas Enterprise from the ground up to handle complex organizational matrixes, stringent security requirements, and global compliance.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-10 rounded-2xl shadow-sm border border-outline-variant/10 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-primary text-3xl">account_balance</span>
              </div>
              <h3 className="text-2xl font-headline mb-4">Centralized Billing</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">Consolidate thousands of freelancer invoices into a single monthly statement. Integrate seamlessly with ERPs like SAP, Oracle, and NetSuite.</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm font-bold"><span className="material-symbols-outlined text-primary text-sm" data-weight="fill">check_circle</span> Automated Tax Forms (W-8BEN, W-9)</li>
                <li className="flex items-center gap-2 text-sm font-bold"><span className="material-symbols-outlined text-primary text-sm" data-weight="fill">check_circle</span> Multi-currency Payouts</li>
              </ul>
            </div>
            <div className="bg-surface-container-lowest p-10 rounded-2xl shadow-sm border border-outline-variant/10 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-primary text-3xl">admin_panel_settings</span>
              </div>
              <h3 className="text-2xl font-headline mb-4">Enterprise Security</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">Bank-grade encryption, custom NDAs, and granular access controls ensure your intellectual property remains secure at all times.</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm font-bold"><span className="material-symbols-outlined text-primary text-sm" data-weight="fill">check_circle</span> SOC 2 Type II Certified</li>
                <li className="flex items-center gap-2 text-sm font-bold"><span className="material-symbols-outlined text-primary text-sm" data-weight="fill">check_circle</span> SSO Integration (Okta, Azure)</li>
              </ul>
            </div>
            <div className="bg-surface-container-lowest p-10 rounded-2xl shadow-sm border border-outline-variant/10 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-primary text-3xl">support_agent</span>
              </div>
              <h3 className="text-2xl font-headline mb-4">Dedicated Account Team</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">Skip the algorithms. Get a dedicated Talent Success Manager who understands your company culture and hand-picks candidates for you.</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm font-bold"><span className="material-symbols-outlined text-primary text-sm" data-weight="fill">check_circle</span> 24/7 Priority Support</li>
                <li className="flex items-center gap-2 text-sm font-bold"><span className="material-symbols-outlined text-primary text-sm" data-weight="fill">check_circle</span> Custom Sourcing Strategies</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#111111] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-tertiary/20 blur-2xl"></div>
              <div className="relative bg-[#1b1b1b] p-8 rounded-2xl border border-white/10">
                <div className="flex gap-4 items-center mb-8 pb-8 border-b border-white/10">
                  <div className="w-16 h-16 bg-white rounded flex items-center justify-center">
                    {/* Placeholder for tech company logo */}
                    <span className="font-headline text-black text-2xl font-black">TC</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-headline">TechCorp Global</h4>
                    <p className="text-outline text-sm">FinTech Decacorn</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-outline uppercase tracking-wider font-bold mb-2">The Challenge</p>
                    <p className="text-surface-container-highest">Needed to scale mobile engineering team by 40% across 3 time zones in under 6 weeks without increasing permanent headcount costs.</p>
                  </div>
                  <div>
                    <p className="text-sm text-outline uppercase tracking-wider font-bold mb-2">The Solution</p>
                    <p className="text-surface-container-highest">Veritas Enterprise curated a bespoke pool of 15 senior React Native developers. Contracting and onboarding were completed within 72 hours via our automated legal flow.</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6 mt-10 pt-8 border-t border-white/10">
                  <div>
                    <p className="text-3xl font-headline text-primary-fixed-dim">60%</p>
                    <p className="text-xs text-outline uppercase">Reduction in time-to-hire</p>
                  </div>
                  <div>
                    <p className="text-3xl font-headline text-primary-fixed-dim">$1.2M</p>
                    <p className="text-xs text-outline uppercase">Saved in recruiting fees</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-headline mb-8 leading-tight">Case Study: <br/><span className="text-primary-fixed-dim">TechCorp Global</span></h2>
              <p className="text-lg text-surface-container-highest mb-12 opacity-80 leading-relaxed">See how one of the world&apos;s fastest-growing fintech companies used Veritas Enterprise to completely rethink their talent acquisition strategy during a critical launch phase.</p>
              <button className="flex items-center gap-2 text-primary-fixed-dim font-bold hover:text-white transition-colors group">
                Read Full Case Study <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-primary text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black opacity-10 rounded-full blur-[100px]"></div>
        <div className="max-w-3xl mx-auto px-8 relative z-10">
          <h2 className="text-5xl font-headline text-on-primary mb-6">Transform Your Workforce Strategy</h2>
          <p className="text-on-primary-container text-xl mb-12 opacity-90 max-w-2xl mx-auto">
            Join the forward-thinking enterprises that are building agile, high-performing teams with Veritas.
          </p>
          <div className="flex justify-center gap-4">
            <button className="px-10 py-5 bg-white text-primary rounded-xl font-bold text-lg hover:bg-surface-container transition-all shadow-xl">
              Talk to an Expert
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
