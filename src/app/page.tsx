
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import SermonSummarizer from '@/components/sections/sermon-summarizer';
import Events from '@/components/sections/events';
import Gallery from '@/components/sections/gallery';
import Donations from '@/components/sections/donations';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <SermonSummarizer />
        <Events />
        <Gallery />
        <Donations />
      </main>
      <Footer />
    </div>
  );
}
