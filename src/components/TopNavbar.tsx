"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TopNavbar() {
  const pathname = usePathname();
  
  const getLinkClasses = (path: string) => {
    return pathname === path 
      ? "text-black font-sans text-sm font-bold border-b-2 border-black pb-1 transition-colors duration-200"
      : "text-black/70 font-sans text-sm hover:text-black transition-colors duration-200";
  };

  return (
    <nav className="sticky top-0 w-full h-[68px] bg-white z-50 border-b border-black/5">
      <div className="flex justify-between items-center px-8 w-full max-w-7xl mx-auto h-full">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 text-xl font-headline font-bold text-black">
            Veritas
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/hire-freelancers" className={getLinkClasses("/hire-freelancers")}>
              Hire Freelancers
            </Link>
            <Link href="/find-work" className={getLinkClasses("/find-work")}>
              Find Work
            </Link>
            <Link href="/enterprise-solutions" className={getLinkClasses("/enterprise-solutions")}>
              Solutions
            </Link>
            <Link href="/why-veritas" className={getLinkClasses("/why-veritas")}>
              Why Veritas
            </Link>
            <Link href="/pricing" className={getLinkClasses("/pricing")}>
              Pricing
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-black/70 text-sm font-semibold scale-95 active:scale-90 transition-transform hover:text-black">Login</Link>
          <Link href="/signup" className="bg-black text-white px-5 py-2 rounded-lg font-semibold text-sm scale-95 active:scale-90 transition-transform hover:bg-[#1a1a1a]">Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}
