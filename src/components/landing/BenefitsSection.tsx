import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, WalletCards, BarChart } from 'lucide-react';

const benefits = [
  {
    icon: <Users className="h-10 w-10 text-accent" />,
    title: 'Streamlined Onboarding',
    description: 'Automate paperwork and create a welcoming experience for new hires from day one.',
  },
  {
    icon: <WalletCards className="h-10 w-10 text-accent" />,
    title: 'Effortless Payroll',
    description: 'Run payroll in minutes with our intuitive system that handles taxes and direct deposits seamlessly.',
  },
  {
    icon: <BarChart className="h-10 w-10 text-accent" />,
    title: 'Insightful Analytics',
    description: 'Gain valuable insights into your workforce with comprehensive reports and dashboards.',
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="h-full snap-start w-full flex flex-col items-center justify-center py-12 md:py-24">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-primary">
          Everything You Need, Nothing You Don't
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-foreground/80">
          Discover how HRMate simplifies complex HR tasks and empowers your team.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-left transform-gpu transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex flex-col items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  {benefit.icon}
                </div>
                <CardTitle className="text-xl font-semibold font-headline">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/70">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
