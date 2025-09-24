"use client";

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    id: '1',
    name: 'Sarah Johnson',
    title: 'HR Manager, TechCorp',
    avatarId: 'testimonial-avatar-1',
    quote:
      'HRMate has been a game-changer for our team. The automation features have saved us countless hours, and the support team is always responsive and helpful. I can\'t imagine going back to our old system.',
  },
  {
    id: '2',
    name: 'Michael Chen',
    title: 'Founder, Innovate Inc.',
    avatarId: 'testimonial-avatar-2',
    quote:
      'As a startup, we needed an HR solution that was affordable, scalable, and easy to use. HRMate checked all the boxes. It has grown with us and simplified everything from payroll to performance reviews.',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    title: 'Director of People, Creative Co.',
    avatarId: 'testimonial-avatar-3',
    quote:
      'The user interface is so intuitive. Our employees adopted it immediately, and we\'ve seen a huge improvement in engagement with HR processes. The analytics dashboard provides insights we never had before.',
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="min-h-screen w-full flex flex-col items-center justify-center bg-secondary/50 py-12 md:py-24">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-primary">
          Loved by HR Professionals Worldwide
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-foreground/80">
          Don't just take our word for it. Here's what our clients have to say.
        </p>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => {
              const avatar = PlaceHolderImages.find((img) => img.id === testimonial.avatarId);
              return (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/2">
                  <div className="p-1">
                    <Card className="h-full flex flex-col">
                      <CardContent className="pt-6 flex-grow">
                        <blockquote className="text-lg italic text-foreground/80">
                          “{testimonial.quote}”
                        </blockquote>
                      </CardContent>
                      <CardFooter className="flex items-center gap-4 mt-4">
                        <Avatar>
                          {avatar && (
                            <AvatarImage
                              src={avatar.imageUrl}
                              alt={avatar.description}
                              data-ai-hint={avatar.imageHint}
                            />
                          )}
                          <AvatarFallback>
                            {testimonial.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-primary">{testimonial.name}</p>
                          <p className="text-sm text-foreground/70">{testimonial.title}</p>
                        </div>
                      </CardFooter>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex"/>
          <CarouselNext className="hidden sm:flex"/>
        </Carousel>
      </div>
    </section>
  );
}
