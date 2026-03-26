import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1b1b1b] dark:bg-[#000000] w-full pt-16 pb-8 border-t border-[#594139]/20 text-[#fcf9f8]">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 px-8 max-w-7xl mx-auto mb-16">
        <div className="col-span-2 md:col-span-1">
          <p className="text-2xl font-headline text-[#fcf9f8] mb-6">Veritas</p>
          <p className="text-[#e0bfb4] font-sans text-sm leading-relaxed mb-8">
            The editorial-grade marketplace for the world&apos;s most talented freelancers and the teams that hire them.
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-surface-container/10 flex items-center justify-center text-white hover:bg-primary transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-sm">share</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-surface-container/10 flex items-center justify-center text-white hover:bg-primary transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-sm">mail</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-surface-container/10 flex items-center justify-center text-white hover:bg-primary transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-sm">public</span>
            </div>
          </div>
        </div>
        <div>
          <p className="text-[#fcf9f8] font-semibold mb-6">Brand</p>
          <ul className="space-y-4">
            <li><Link href="#" className="text-[#e0bfb4] hover:text-[#fcf9f8] text-sm hover:translate-x-1 transition-transform inline-block">Style Guide</Link></li>
            <li><Link href="#" className="text-[#e0bfb4] hover:text-[#fcf9f8] text-sm hover:translate-x-1 transition-transform inline-block">Manifesto</Link></li>
            <li><Link href="#" className="text-[#e0bfb4] hover:text-[#fcf9f8] text-sm hover:translate-x-1 transition-transform inline-block">Talent Program</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[#fcf9f8] font-semibold mb-6">Product</p>
          <ul className="space-y-4">
            <li><Link href="#" className="text-[#e0bfb4] hover:text-[#fcf9f8] text-sm hover:translate-x-1 transition-transform inline-block">For Companies</Link></li>
            <li><Link href="#" className="text-[#e0bfb4] hover:text-[#fcf9f8] text-sm hover:translate-x-1 transition-transform inline-block">For Freelancers</Link></li>
            <li><Link href="#" className="text-[#e0bfb4] hover:text-[#fcf9f8] text-sm hover:translate-x-1 transition-transform inline-block">Integrations</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[#fcf9f8] font-semibold mb-6">Company</p>
          <ul className="space-y-4">
            <li><Link href="#" className="text-[#e0bfb4] hover:text-[#fcf9f8] text-sm hover:translate-x-1 transition-transform inline-block">About Us</Link></li>
            <li><Link href="#" className="text-[#e0bfb4] hover:text-[#fcf9f8] text-sm hover:translate-x-1 transition-transform inline-block">Careers</Link></li>
            <li><Link href="#" className="text-[#e0bfb4] hover:text-[#fcf9f8] text-sm hover:translate-x-1 transition-transform inline-block">Trust & Safety</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[#e0bfb4] text-xs">© 2024 Veritas. All rights reserved.</p>
        <div className="flex gap-8">
          <Link href="#" className="text-[#e0bfb4] text-xs hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="text-[#e0bfb4] text-xs hover:text-white transition-colors">Terms of Service</Link>
          <Link href="#" className="text-[#e0bfb4] text-xs hover:text-white transition-colors">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
}
