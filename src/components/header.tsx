import { TrainFront } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-primary text-primary-foreground shadow-md">
      <div className="container mx-auto flex items-center gap-4 h-16 px-4 md:px-6">
        <TrainFront className="h-8 w-8" />
        <h1 className="text-2xl font-bold tracking-tight">
          Rail Notifier
        </h1>
      </div>
    </header>
  );
}
