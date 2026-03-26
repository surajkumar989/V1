import React from "react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row w-full h-full bg-surface absolute top-0 left-0 z-[100]">
      {/* Left Panel: Brand Visual Treatment */}
      <section className="w-full md:w-1/2 bg-[#111111] relative overflow-hidden flex flex-col justify-between p-12 lg:p-20">
        {/* Decorative Grain/Texture Overlay */}
        <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none"></div>
        
        {/* Branding */}
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2 mb-24 cursor-pointer">
            <span className="material-symbols-outlined text-primary text-4xl" data-weight="fill">diamond</span>
            <span className="font-headline text-3xl text-white tracking-tight">Veritas</span>
          </Link>
          <div className="max-w-md">
            <h2 className="font-headline text-5xl lg:text-7xl text-white leading-tight mb-8">
              Welcome back to excellence
            </h2>
            <p className="text-outline-variant text-lg lg:text-xl font-light leading-relaxed opacity-80">
              Pick up right where you left off. The world&apos;s best work awaits.
            </p>
          </div>
        </div>
        
        {/* Stats & Visual Anchor */}
        <div className="relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-white/10">
            <div>
              <div className="font-mono text-primary text-2xl font-bold">10K+</div>
              <div className="text-outline-variant text-xs uppercase tracking-widest mt-1">Companies</div>
            </div>
            <div>
              <div className="font-mono text-primary text-2xl font-bold">98%</div>
              <div className="text-outline-variant text-xs uppercase tracking-widest mt-1">Satisfaction</div>
            </div>
            <div>
              <div className="font-mono text-primary text-2xl font-bold">$2M+</div>
              <div className="text-outline-variant text-xs uppercase tracking-widest mt-1">Paid</div>
            </div>
          </div>
        </div>
        
        {/* Background Aesthetic Element */}
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-secondary/10 rounded-full blur-[80px]"></div>
      </section>

      {/* Right Panel: Log In Form */}
      <section className="w-full md:w-1/2 bg-surface flex items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-[400px] flex flex-col gap-8">
          
          <div className="space-y-2">
            <h2 className="font-headline text-3xl text-on-surface">Log in to your account</h2>
            <p className="text-on-surface-variant text-sm">Enter your credentials to access your workspace.</p>
          </div>
          
          {/* OAuth Section */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 px-4 py-3 bg-surface-container-lowest border border-outline-variant/20 rounded-lg hover:bg-surface-container-low transition-all duration-200 active:scale-95">
              <img alt="Google logo" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6M35Y9KYzm7D0I8OzcREckit3nwY5pFd7pVs86z9zqYZ_8v4bqNJqpV-HLa3a1EQfzUFyi5l5foZevthFE5kF9k7TQJgeG9ClOPhdR0BZ6kAdtM2HQDxior-y-WPISj-dtzKN26ySfuf255teQZaZRW-fNm8YFLmSq63bx3_dCQpW4A02r2Wfxy5-c6Kav711jbIcCVSRjyZ9nShbD-V1V5e1AuYDii42FwKY43uA7GVjdYIG1kEb3iihwOIAqnkgjeXZ0g7zRjJ3" />
              <span className="text-sm font-medium">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 px-4 py-3 bg-surface-container-lowest border border-outline-variant/20 rounded-lg hover:bg-surface-container-low transition-all duration-200 active:scale-95">
              <img alt="GitHub logo" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4wRfDnJQWM3B_yQ6Sw5t2ih_GwgXkbY3LRoDlBYKI2BRPCVBUZk7U8eC_WIju7ODH2MBJZdAqq4HLE7cUKl5KmYEemsdTHwnPhwNtQc_ZE2hNIxwhUgAd-NcwNUA6VbaL2cEHMO7t_a3Kxg1iqO-hoMlI4Ep_efc8m5_YNFZu1OG_MNdSS-Gb4qGI1QsEzIDRHePjoJPCdmfbl7klt7h7fi1lEJgm2sA_TIUjF_TR6mSVGKj6nOTZfcVvNUJCtPoGrzN0evKy81yA" />
              <span className="text-sm font-medium">GitHub</span>
            </button>
          </div>
          
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-outline-variant/20"></div>
            <span className="flex-shrink mx-4 text-xs font-mono text-outline uppercase tracking-widest">or email</span>
            <div className="flex-grow border-t border-outline-variant/20"></div>
          </div>
          
          {/* Login Form */}
          <form className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant ml-1" htmlFor="email">Email address</label>
                <input className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/20 rounded-lg focus:ring-2 focus:ring-primary/10 focus:border-primary outline-none transition-all placeholder:text-outline/50" id="email" placeholder="john@example.com" type="email" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between items-center ml-1 mb-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant" htmlFor="password">Password</label>
                  <Link href="#" className="text-xs font-semibold text-primary hover:underline">Forgot password?</Link>
                </div>
                <input className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant/20 rounded-lg focus:ring-2 focus:ring-primary/10 focus:border-primary outline-none transition-all placeholder:text-outline/50" id="password" placeholder="••••••••" type="password" />
              </div>
            </div>
            
            <div className="flex items-center gap-3 px-1">
              <div className="flex items-center h-5">
                <input className="w-4 h-4 text-primary border-outline-variant/40 rounded focus:ring-primary cursor-pointer border" id="remember" type="checkbox" />
              </div>
              <label className="text-sm text-on-surface-variant leading-tight cursor-pointer" htmlFor="remember">
                Remember me for 30 days
              </label>
            </div>
            
            <button className="w-full group py-4 bg-primary text-on-primary rounded-lg font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary-container transition-all duration-300 editorial-shadow active:scale-[0.98]" type="submit">
              Sign In
              <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
            </button>
          </form>
          
          <div className="pt-4 text-center">
            <p className="text-on-surface-variant text-sm">
              Don&apos;t have an account? 
              <Link className="text-primary font-bold ml-1 hover:underline inline-flex items-center gap-1" href="/signup">
                Sign up
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
