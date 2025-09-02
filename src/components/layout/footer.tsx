
import { MapPin, Phone, Mail, Heart, Twitter, Facebook, Instagram } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  return (
    <footer id="contato" className="bg-muted/50 w-full mt-24">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-headline font-bold text-foreground">Esperança Viva</h3>
            <p className="text-muted-foreground">
              Uma comunidade de fé, esperança e amor, dedicada a servir e crescer juntos.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-headline font-semibold text-foreground">Contato</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <span>Rua da Fé, 123, Cidade da Esperança, BR</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <span>(11) 98765-4321</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <a href="mailto:contato@esperancaviva.org" className="hover:text-primary">contato@esperancaviva.org</a>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-headline font-semibold text-foreground">Siga-nos</h3>
            <div className="flex gap-4">
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="text-center text-sm text-muted-foreground flex items-center justify-center gap-1">
          Feito com <Heart className="h-4 w-4 text-primary" /> por uma comunidade de fé. © {new Date().getFullYear()} Esperança Viva.
        </div>
      </div>
    </footer>
  );
}
