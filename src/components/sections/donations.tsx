
import { Button } from "@/components/ui/button";
import { HeartHandshake } from "lucide-react";
import Image from "next/image";

export default function Donations() {
  return (
    <section id="doacoes" className="py-20 md:py-28">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center bg-secondary/30 p-8 md:p-12 rounded-2xl">
          <div className="space-y-6">
            <div className="inline-block bg-secondary p-3 rounded-full">
              <HeartHandshake className="h-8 w-8 text-secondary-foreground" />
            </div>
            <h2 className="text-3xl font-headline font-bold text-foreground sm:text-4xl">
              Apoie Nossa Missão
            </h2>
            <p className="text-lg text-muted-foreground">
              Sua generosidade nos ajuda a continuar nosso trabalho na comunidade, a manter nosso espaço de adoração e a espalhar a mensagem de esperança. Cada contribuição faz a diferença.
            </p>
            <Button size="lg">
              Faça uma Doação
            </Button>
          </div>
          <div className="relative h-64 md:h-full w-full rounded-xl overflow-hidden shadow-lg">
             <Image 
                src="https://picsum.photos/600/400" 
                alt="Comunidade unida"
                fill
                className="object-cover"
                data-ai-hint="community charity"
              />
          </div>
        </div>
      </div>
    </section>
  );
}
