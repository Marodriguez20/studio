import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Bot, BookUser, FileText } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
const featureAppointmentImage = PlaceHolderImages.find(p => p.id === 'feature-appointment');
const featureReportsImage = PlaceHolderImages.find(p => p.id === 'feature-reports');
const featureChatbotImage = PlaceHolderImages.find(p => p.id === 'feature-chatbot');

const features = [
  {
    icon: <BookUser className="h-10 w-10 text-primary" />,
    title: 'Reserva de Citas Fácil',
    description: 'Los pacientes pueden encontrar médicos y reservar citas fácilmente con unos pocos clics.',
    image: featureAppointmentImage
  },
  {
    icon: <FileText className="h-10 w-10 text-primary" />,
    title: 'Informes Médicos Centralizados',
    description: 'Los médicos pueden generar y gestionar los informes médicos de los pacientes de forma segura.',
    image: featureReportsImage
  },
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'Asistencia con IA',
    description: 'Nuestro chatbot te ayuda a navegar por la aplicación y responde a tus preguntas 24/7.',
    image: featureChatbotImage
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground font-headline">
            Revolucionando la Atención al Paciente
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
            MediReact proporciona una conexión perfecta entre pacientes y médicos, haciendo que la gestión de la salud sea más sencilla que nunca.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/book-appointment">Reservar una Cita</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/login">Acceder a su Panel</Link>
            </Button>
          </div>
        </div>
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover -z-10 opacity-10"
          />
        )}
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Un Nuevo Estándar en la Atención Médica</h2>
            <p className="mt-3 max-w-xl mx-auto text-muted-foreground">
              Explore las características que hacen de MediReact la elección correcta para usted.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="flex flex-col overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-2xl">
                {feature.image && (
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={feature.image.imageUrl}
                      alt={feature.image.description}
                      data-ai-hint={feature.image.imageHint}
                      width={600}
                      height={400}
                      className="object-cover w-full h-full"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-4">
                    {feature.icon}
                    <CardTitle className="font-headline">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Para Pacientes y Médicos por Igual</h2>
              <p className="mt-4 text-muted-foreground">
                Hemos diseñado nuestra plataforma para que sea intuitiva y potente para todos en el viaje de la atención médica.
              </p>
              <ul className="mt-6 space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-accent mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Acceso Seguro</h4>
                    <p className="text-sm text-muted-foreground">La autenticación basada en roles garantiza que sus datos estén seguros y privados.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-accent mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Paneles Personalizados</h4>
                    <p className="text-sm text-muted-foreground">Obtenga una visión general de lo que más le importa.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-accent mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Flujo de Trabajo Eficiente</h4>
                    <p className="text-sm text-muted-foreground">Optimice la gestión de citas y el mantenimiento de registros.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-primary/10 p-8 rounded-lg">
                <div className="text-center">
                    <p className="text-lg font-semibold text-primary-foreground/80">¿Listo para empezar?</p>
                    <p className="mt-2 text-muted-foreground">Únase a MediReact hoy y tome el control de su experiencia de atención médica.</p>
                    <Button asChild size="lg" className="mt-6 bg-accent hover:bg-accent/90 text-accent-foreground">
                        <Link href="/register">Regístrese Ahora</Link>
                    </Button>
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
