import { Button } from '@/components/ui/button';
import { Briefcase, Twitter, Linkedin, Github } from 'lucide-react';
import Link from 'next/link';

export function CtaFooterSection() {
  return (
    <section id="cta" className="h-full snap-start w-full flex flex-col justify-center bg-primary text-primary-foreground">
      <div className="container flex-1 flex flex-col items-center justify-center text-center px-4 md:px-6">
        <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">
          Ready to Transform Your HR?
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-primary-foreground/80">
          Join thousands of companies who trust HRMate to manage their people operations. Get started today with a 14-day free trial.
        </p>
        <Button size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground transition-transform duration-200 hover:scale-105">
          Start Your Free Trial
        </Button>
      </div>
      <footer className="w-full border-t border-primary-foreground/10 py-8">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6 px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-accent" />
            <span className="font-bold text-xl font-headline">HRMate</span>
          </div>
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} HRMate. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">
              <Twitter className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">
              <Linkedin className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">
              <Github className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </footer>
    </section>
  );
}
