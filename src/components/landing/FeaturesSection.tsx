import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';

const features = [
  {
    id: 'automation',
    title: 'Automate Repetitive Tasks',
    description: 'Free up your HR team from manual data entry and repetitive workflows. Our automation engine handles the heavy lifting, so you can focus on strategic initiatives.',
    bullets: [
      'Automated onboarding and offboarding checklists',
      'Time-off request and approval workflows',
      'Scheduled report generation',
    ],
    image: PlaceHolderImages.find((img) => img.id === 'feature-automation'),
  },
  {
    id: 'payroll',
    title: 'Integrated Payroll Management',
    description: 'Say goodbye to payroll headaches. HRMate’s fully integrated system ensures accuracy, compliance, and timeliness, every single pay run.',
    bullets: [
      'Automatic tax calculations and filings',
      'Direct deposit and multiple pay rates',
      'Year-end reporting and W-2s',
    ],
    image: PlaceHolderImages.find((img) => img.id === 'feature-payroll'),
  },
  {
    id: 'performance',
    title: 'Track and Boost Performance',
    description: 'Foster a culture of growth with our performance management tools. Set goals, conduct reviews, and provide continuous feedback to help your employees thrive.',
    bullets: [
      'Customizable review templates',
      '360-degree feedback and peer reviews',
      'Goal setting and progress tracking (OKRs)',
    ],
    image: PlaceHolderImages.find((img) => img.id === 'feature-performance'),
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="h-full snap-start w-full flex flex-col items-center justify-center py-12 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-primary">
            Packed with Powerful Features
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-foreground/80">
            HRMate is designed to be powerful yet simple, giving you the tools you need to succeed.
          </p>
        </div>

        <div className="space-y-20">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 !== 0 ? 'md:grid-flow-col-dense' : ''
              }`}
            >
              <div className={`space-y-4 ${index % 2 !== 0 ? 'md:col-start-2' : ''}`}>
                <h3 className="text-2xl font-bold font-headline text-primary">{feature.title}</h3>
                <p className="text-foreground/80">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                      <span className="text-foreground/70">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {feature.image && (
                <div className={`flex items-center justify-center ${index % 2 !== 0 ? 'md:col-start-1' : ''}`}>
                  <Image
                    src={feature.image.imageUrl}
                    alt={feature.image.description}
                    width={600}
                    height={500}
                    className="rounded-lg shadow-lg object-contain"
                    data-ai-hint={feature.image.imageHint}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
