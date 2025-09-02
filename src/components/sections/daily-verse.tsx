
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";

const verses = [
  { text: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.", reference: "João 3:16" },
  { text: "Posso todas as coisas em Cristo que me fortalece.", reference: "Filipenses 4:13" },
  { text: "O Senhor é o meu pastor; nada me faltará.", reference: "Salmos 23:1" },
  { text: "Mas os que esperam no Senhor renovarão as suas forças; subirão com asas como águias; correrão, e não se cansarão; caminharão, e não se fatigarão.", reference: "Isaías 40:31" },
  { text: "Confia no Senhor de todo o teu coração, e não te estribes no teu próprio entendimento. Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas.", reference: "Provérbios 3:5-6" }
];

export default function DailyVerse() {
  const [verse, setVerse] = useState<{ text: string; reference: string } | null>(null);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * verses.length);
    setVerse(verses[randomIndex]);
  }, []);

  if (!verse) {
    return (
      <Card className="mt-8 bg-primary/20 border-primary/50 shadow-lg animate-pulse">
        <CardContent className="p-6">
          <div className="h-8 bg-muted rounded w-3/4 mx-auto"></div>
          <div className="h-4 bg-muted rounded w-1/4 mx-auto mt-4"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mt-8 bg-primary/10 border-primary/30 shadow-lg">
      <CardContent className="p-6">
        <blockquote className="text-center">
          <p className="text-xl md:text-2xl font-body text-foreground/90 italic">
            "{verse.text}"
          </p>
          <footer className="mt-4 text-lg font-headline text-foreground/70">
            — {verse.reference}
          </footer>
        </blockquote>
      </CardContent>
    </Card>
  );
}
