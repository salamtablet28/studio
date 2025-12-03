import Image from 'next/image';
import { Header } from '@/components/header';
import { PriorityList } from '@/components/priority-list';
import { TicketCheckerForm } from '@/components/ticket-checker-form';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-train');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative w-full h-64 md:h-80">
          {heroImage && (
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
          )}
          <div className="absolute inset-0 bg-primary/70 flex flex-col justify-center items-center text-center p-4">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground tracking-tight">
              Never Miss a Train Ticket Again
            </h1>
            <p className="mt-4 text-lg md:text-xl text-primary-foreground/80 max-w-2xl">
              Get real-time email alerts when sold-out train tickets become available on KAI Access.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
                <TicketCheckerForm />
                <PriorityList />
            </div>
        </div>

      </main>
      <footer className="py-6 bg-muted/50">
        <div className="container text-center text-muted-foreground text-sm">
            © {new Date().getFullYear()} Rail Notifier. All Rights Reserved. Find your journey on <a href="https://booking.kai.id/" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">booking.kai.id</a>.
        </div>
      </footer>
    </div>
  );
}
