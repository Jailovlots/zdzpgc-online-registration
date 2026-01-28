import { Link } from "wouter";
import { ArrowRight, CheckCircle2, ShieldCheck, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import PublicLayout from "@/components/layout/PublicLayout";
import heroSchool from "@/assets/hero-school.png";

export default function Home() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary/5 py-20 md:py-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-in slide-in-from-left duration-700">
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                Enrollment Open for SY 2026-2027
              </div>
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Excellence in <br/>
                <span className="text-primary">Education & Faith</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Immaculate Conception High School provides a holistic education that empowers students to become future leaders with character, competence, and compassion.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/enroll">
                  <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 h-12 shadow-lg shadow-secondary/20 transition-all hover:scale-105">
                    Enroll Now
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" size="lg" className="border-primary/20 text-primary hover:bg-primary/5 h-12">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative animate-in slide-in-from-right duration-700 delay-200">
              <div className="absolute -inset-4 bg-secondary/20 rounded-2xl blur-2xl transform -rotate-2"></div>
              <div className="relative rounded-2xl overflow-hidden border-4 border-white shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500">
                <img 
                  src={heroSchool} 
                  alt="ICHS Campus" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose ICHS?</h2>
            <p className="text-muted-foreground">We combine traditional values with modern technology to provide the best learning environment for your child.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Academic Excellence",
                desc: "Consistently top-performing in national assessments and university admissions."
              },
              {
                icon: CreditCard,
                title: "Online Integration",
                desc: "Seamless online enrollment, grade viewing, and secure tuition payments."
              },
              {
                icon: CheckCircle2,
                title: "Holistic Development",
                desc: "Comprehensive programs in arts, sports, and community service."
              }
            ].map((feature, i) => (
              <div key={i} className="group p-8 rounded-xl bg-background border border-border hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Ready to Join the ICHS Family?</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 text-lg">
            Experience a seamless enrollment process with our new Online School Information System.
          </p>
          <Link href="/enroll">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold px-10 h-14 rounded-full shadow-lg">
              Start Enrollment <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
