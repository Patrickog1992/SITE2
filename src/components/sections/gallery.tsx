
import Image from 'next/image';

const images = [
    { src: 'https://picsum.photos/id/1015/600/800', hint: 'nature spiritual', width: 600, height: 800 },
    { src: 'https://picsum.photos/id/103/800/600', hint: 'church architecture', width: 800, height: 600 },
    { src: 'https://picsum.photos/id/1040/600/800', hint: 'community gathering', width: 600, height: 800 },
    { src: 'https://picsum.photos/id/219/600/600', hint: 'prayer hands', width: 600, height: 600 },
    { src: 'https://picsum.photos/id/292/800/600', hint: 'stained glass', width: 800, height: 600 },
    { src: 'https://picsum.photos/id/15/600/800', hint: 'sunrise landscape', width: 600, height: 800 },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-20 md:py-28 bg-muted/50">
      <div className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-headline font-bold text-foreground sm:text-4xl">
            Galeria Inspiradora
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Momentos e paisagens que nos lembram da beleza da criação e da nossa fé.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((image, index) => (
                <div key={index} className={`relative overflow-hidden rounded-xl shadow-lg group ${index === 1 || index === 4 ? 'col-span-2' : ''} ${index === 0 || index === 2 || index === 5 ? 'aspect-[3/4]' : 'aspect-video'}`}>
                    <Image
                        src={image.src}
                        alt={`Imagem inspiradora ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint={image.hint}
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
