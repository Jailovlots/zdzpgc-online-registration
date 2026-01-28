import { Link, useLocation } from "wouter";
import { GraduationCap, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      {/* Navbar */}
      <header className="border-b border-border/40 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg text-primary leading-none">Immaculate Conception</span>
                <span className="text-xs text-muted-foreground tracking-wider uppercase">High School</span>
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/"><a className={`text-sm font-medium transition-colors hover:text-primary ${location === '/' ? 'text-primary' : 'text-muted-foreground'}`}>Home</a></Link>
            <Link href="/about"><a className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">About</a></Link>
            <Link href="/admissions"><a className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Admissions</a></Link>
            <Link href="/contact"><a className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Contact</a></Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/auth">
              <Button variant="default" className="gap-2 bg-primary hover:bg-primary/90 text-white font-medium shadow-lg shadow-primary/20">
                <LogIn className="h-4 w-4" /> SIS Login
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 mt-auto">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-8 w-8 text-secondary" />
              <span className="font-serif font-bold text-xl">Immaculate Conception High School</span>
            </div>
            <p className="text-primary-foreground/80 max-w-sm mb-6">
              Nurturing excellence, faith, and service in every student since 1976. Providing quality education with a modern approach.
            </p>
            <div className="text-sm text-primary-foreground/60">
              © 2026 Immaculate Conception High School. All rights reserved.
            </div>
          </div>
          
          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-secondary">Quick Links</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><Link href="/"><a className="hover:text-white transition-colors">Home</a></Link></li>
              <li><Link href="/enroll"><a className="hover:text-white transition-colors">Enrollment</a></Link></li>
              <li><Link href="/portal"><a className="hover:text-white transition-colors">Student Portal</a></Link></li>
              <li><Link href="/careers"><a className="hover:text-white transition-colors">Careers</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4 text-secondary">Contact Us</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>123 Education Avenue, Manila</li>
              <li>(02) 8123-4567</li>
              <li>info@ichs.edu.ph</li>
              <li className="flex gap-4 mt-4">
                {/* Social icons placeholders */}
                <div className="h-8 w-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">f</div>
                <div className="h-8 w-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">t</div>
                <div className="h-8 w-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">ig</div>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
