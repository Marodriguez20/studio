import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { PlaceHolderImages } from '@/lib/placeholder-images'

export default function NotFound() {
  const notFoundImage = PlaceHolderImages.find(p => p.id === 'not-found');

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] text-center px-4">
        {notFoundImage && (
            <Image 
                src={notFoundImage.imageUrl} 
                alt={notFoundImage.description} 
                data-ai-hint={notFoundImage.imageHint}
                width={300} 
                height={200}
                className="mb-8 rounded-lg"
            />
        )}
      <h1 className="text-6xl font-bold font-headline text-primary">404</h1>
      <h2 className="text-2xl font-semibold mt-4">Página No Encontrada</h2>
      <p className="text-muted-foreground mt-2">
        Lo sentimos, no pudimos encontrar la página que estás buscando.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Volver al Inicio</Link>
      </Button>
    </div>
  )
}
