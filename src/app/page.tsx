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
    title: 'Easy Appointment Booking',
    description: 'Patients can easily find doctors and book appointments in a few clicks.',
    image: featureAppointmentImage
  },
  {
    icon: <FileText className="h-10 w-10 text-primary" />,
    title: 'Centralized Medical Reports',
    description: 'Doctors can generate and manage patient medical reports securely.',
    image: featureReportsImage
  },
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'AI-Powered Assistance',
    description: 'Our chatbot helps you navigate the app and answers your questions 24/7.',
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
            Revolutionizing Patient Care
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
            MediReact provides a seamless connection between patients and doctors, making healthcare management simpler than ever.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/book-appointment">Book an Appointment</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/login">Access Your Dashboard</Link>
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
            <h2 className="text-3xl md:text-4xl font-bold font-headline">A New Standard in Healthcare</h2>
            <p className="mt-3 max-w-xl mx-auto text-muted-foreground">
              Explore the features that make MediReact the right choice for you.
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
              <h2 className="text-3xl md:text-4xl font-bold font-headline">For Patients & Doctors Alike</h2>
              <p className="mt-4 text-muted-foreground">
                We've designed our platform to be intuitive and powerful for everyone in the healthcare journey.
              </p>
              <ul className="mt-6 space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-accent mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Secure Access</h4>
                    <p className="text-sm text-muted-foreground">Role-based authentication ensures your data is safe and private.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-accent mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Personalized Dashboards</h4>
                    <p className="text-sm text-muted-foreground">Get an at-a-glance overview of what matters most to you.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-accent mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Efficient Workflow</h4>
                    <p className="text-sm text-muted-foreground">Streamline appointment management and record-keeping.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-primary/10 p-8 rounded-lg">
                <div className="text-center">
                    <p className="text-lg font-semibold text-primary-foreground/80">Ready to get started?</p>
                    <p className="mt-2 text-muted-foreground">Join MediReact today and take control of your healthcare experience.</p>
                    <Button asChild size="lg" className="mt-6 bg-accent hover:bg-accent/90 text-accent-foreground">
                        <Link href="/register">Sign Up Now</Link>
                    </Button>
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
