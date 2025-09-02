
import DailyVerse from "./daily-verse";

export default function Hero() {
  return (
    <section className="relative w-full py-20 md:py-32 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/1600/900?grayscale&blur=2')" }} data-ai-hint="spiritual landscape">
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm"></div>
      <div className="container relative z-10 text-center">
        <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Bem-vindo à <span className="text-primary-foreground" style={{ textShadow: '2px 2px 4px hsl(var(--primary))' }}>Esperança Viva</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
          Encontre paz, comunidade e um propósito maior. Junte-se a nós em nossa jornada de fé.
        </p>
        <DailyVerse />
      </div>
    </section>
  );
}
