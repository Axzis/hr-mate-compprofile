import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

export function HeroSection() {
  const desktopImage = PlaceHolderImages.find((img) => img.id === 'hero-desktop');
  const mobileImage = PlaceHolderImages.find((img) => img.id === 'hero-mobile');

  return (
    <section
      id="hero"
      className="h-full snap-start w-full flex items-center justify-center bg-background"
    >
      <div className="container px-4 md:px-6 grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline tracking-tight text-primary">
            Revolutionize Your HR Management
          </h1>
          <p className="text-lg text-foreground/80 max-w-xl mx-auto md:mx-0">
            HRMate provides an all-in-one solution to streamline your HR processes, from onboarding to payroll, so you can focus on what matters most: your people.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground transition-transform duration-200 hover:scale-105">
              Get Started for Free
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="transition-transform duration-200 hover:scale-105">
              Learn More
            </Button>
          </div>
        </div>
        <div className="relative flex justify-center items-center h-full">
          {desktopImage && (
            <div className="w-full max-w-lg transform-gpu transition-transform duration-500 hover:scale-105">
              <Image
                src={desktopImage.imageUrl}
                alt={desktopImage.description}
                width={800}
                height={600}
                className="rounded-xl shadow-2xl object-cover"
                data-ai-hint={desktopImage.imageHint}
                priority
              />
            </div>
          )}
          {mobileImage && (
            <div className="absolute -bottom-8 -right-8 w-1/3 max-w-[150px] transform-gpu transition-transform duration-500 hover:scale-110 hover:rotate-3 hidden lg:block">
              <Image
                src={mobileImage.imageUrl}
                alt={mobileImage.description}
                width={300}
                height={600}
                className="rounded-xl shadow-2xl object-cover"
                data-ai-hint={mobileImage.imageHint}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
