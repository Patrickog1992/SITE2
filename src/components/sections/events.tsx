
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const events = [
  {
    date: "25 DEZ",
    title: "Culto de Natal",
    description: "Celebração especial do nascimento de Jesus com cânticos e uma mensagem de esperança.",
    location: "Salão Principal",
    type: "Culto"
  },
  {
    date: "01 JAN",
    title: "Vigília de Ano Novo",
    description: "Vamos receber o novo ano juntos em oração e gratidão.",
    location: "Salão Principal",
    type: "Especial"
  },
  {
    date: "15 JAN",
    title: "Retiro de Jovens",
    description: "Um fim de semana de comunhão, aprendizado e diversão para os jovens da nossa igreja.",
    location: "Acampamento Paraíso",
    type: "Retiro"
  },
   {
    date: "05 FEV",
    title: "Campanha do Agasalho",
    description: "Coleta de roupas de inverno para doar à comunidade local.",
    location: "Pátio da Igreja",
    type: "Ação Social"
  }
];

export default function Events() {
  return (
    <section id="eventos" className="py-20 md:py-28">
      <div className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-headline font-bold text-foreground sm:text-4xl">
            Próximos Eventos
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Participe de nossos encontros e fortaleça sua fé e seus laços com a comunidade.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event, index) => (
            <Card key={index} className="flex flex-col hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <CardHeader className="bg-primary/20 p-4">
                <div className="text-center font-bold text-primary-foreground">
                    <div className="text-3xl font-headline">{event.date.split(' ')[0]}</div>
                    <div className="text-sm tracking-wider">{event.date.split(' ')[1]}</div>
                </div>
              </CardHeader>
              <CardContent className="p-4 flex-grow flex flex-col bg-card">
                <Badge variant="secondary" className="self-start mb-2">{event.type}</Badge>
                <CardTitle className="text-lg font-headline mb-2">{event.title}</CardTitle>
                <p className="text-sm text-muted-foreground flex-grow mb-4">{event.description}</p>
                <div className="text-xs text-muted-foreground flex items-center gap-2 mt-auto pt-4 border-t">
                  <MapPin className="h-4 w-4" />
                  <span>{event.location}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
