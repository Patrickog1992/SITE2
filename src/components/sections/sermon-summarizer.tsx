
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { summarizeSermon, type SummarizeSermonOutput } from "@/ai/flows/sermon-summarization";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Wand2, Loader2, FileText } from "lucide-react";

const formSchema = z.object({
  sermonText: z.string().min(100, "O sermão deve ter pelo menos 100 caracteres."),
});

type FormValues = z.infer<typeof formSchema>;

export default function SermonSummarizer() {
  const [summary, setSummary] = useState<SummarizeSermonOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sermonText: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setSummary(null);
    try {
      const result = await summarizeSermon(values);
      setSummary(result);
    } catch (error) {
      console.error("Error summarizing sermon:", error);
      toast({
        variant: "destructive",
        title: "Erro ao resumir",
        description: "Não foi possível gerar o resumo. Por favor, tente novamente.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="sermoes" className="py-20 md:py-28 bg-muted/50">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <h2 className="text-3xl font-headline font-bold text-foreground sm:text-4xl">
            Resumo de Sermões com IA
          </h2>
          <p className="text-lg text-muted-foreground">
            Perdeu o último sermão ou quer revisitar as principais mensagens? Cole o texto do sermão abaixo e nossa IA criará um resumo conciso para você.
          </p>
          <div className="flex items-center gap-2 text-sm text-primary">
            <Wand2 className="h-5 w-5" />
            <span>Powered by Genkit AI</span>
          </div>
        </div>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Gerar Resumo</CardTitle>
            <CardDescription>Cole o texto do sermão para obter um resumo.</CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent>
                <FormField
                  control={form.control}
                  name="sermonText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="sr-only">Texto do Sermão</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Cole o texto completo do sermão aqui..."
                          className="min-h-[150px] resize-y"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Gerando...
                    </>
                  ) : (
                    "Resumir Sermão"
                  )}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
      {summary && (
        <div className="container mt-12">
            <Card className="bg-background shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileText className="h-6 w-6 text-primary"/>
                        Resumo do Sermão
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-base leading-relaxed text-foreground/90 whitespace-pre-wrap">{summary.summary}</p>
                </CardContent>
            </Card>
        </div>
      )}
    </section>
  );
}
