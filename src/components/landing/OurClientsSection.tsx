import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const clients = [
  { id: 'client-logo-1', name: 'Innovate Inc.' },
  { id: 'client-logo-2', name: 'TechCorp' },
  { id: 'client-logo-3', name: 'Creative Co.' },
  { id: 'client-logo-4', name: 'Solutions Ltd.' },
  { id: 'client-logo-5', name: 'Global Co' },
  { id: 'client-logo-6', name: 'Quantum Inc' },
];

export function OurClientsSection() {
  return (
    <section id="clients" className="min-h-screen w-full flex flex-col items-center justify-center py-12 md:py-24 bg-background">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-primary">
          Trusted by Industry Leaders
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-foreground/80">
          We are proud to partner with a diverse range of companies, from innovative startups to established enterprise leaders.
        </p>
        <div className="mt-12">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-x-16">
            {clients.map((client) => {
              const clientImage = PlaceHolderImages.find((img) => img.id === client.id);
              return (
                clientImage && (
                  <div key={client.id} className="flex justify-center" title={client.name}>
                    <Image
                      src={clientImage.imageUrl}
                      alt={`${client.name} Logo`}
                      width={140}
                      height={70}
                      className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                      data-ai-hint={clientImage.imageHint}
                    />
                  </div>
                )
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
