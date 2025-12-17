import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Lightbulb, Users, GraduationCap } from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: <Briefcase className="w-8 h-8 text-primary" />,
    title: 'Pekerjaan Fleksibel',
    description: 'Temukan pekerjaan paruh waktu atau proyek lepas yang sesuai dengan jadwal Anda.',
    image: PlaceHolderImages.find(img => img.id === 'feature-1'),
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-primary" />,
    title: 'Workshop Keterampilan',
    description: 'Tingkatkan keahlian Anda melalui berbagai pelatihan online dari para ahli.',
    image: PlaceHolderImages.find(img => img.id === 'feature-2'),
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: 'Komunitas Solid',
    description: 'Terhubung dengan sesama ibu rumah tangga, berbagi pengalaman dan ide usaha.',
    image: PlaceHolderImages.find(img => img.id === 'feature-3'),
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Logo />
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Masuk</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Gabung Sekarang</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground">
              Pemberdayaan Ibu, Kekuatan Keluarga
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              MomSkill adalah platform untuk ibu rumah tangga menemukan pekerjaan,
              meningkatkan keterampilan, dan berkolaborasi dalam komunitas yang suportif.
            </p>
            <Button size="lg" className="mt-8" asChild>
              <Link href="/register">Mulai Perjalanan Anda</Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Kenapa MomSkill?</h2>
              <p className="mt-2 max-w-xl mx-auto text-muted-foreground">
                Kami menyediakan semua yang Anda butuhkan untuk berkembang dari rumah.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="items-center">
                    <div className="bg-secondary rounded-full p-4">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="bg-secondary py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-headline font-bold">Kisah Sukses Ibu Hebat</h2>
            <div className="mt-8 max-w-3xl mx-auto">
              <Card className="p-8">
                <CardContent className="flex flex-col items-center">
                  <Image
                    src={PlaceHolderImages.find(img => img.id === 'testimonial-1')?.imageUrl || ''}
                    alt="Testimonial user"
                    width={80}
                    height={80}
                    className="rounded-full"
                    data-ai-hint="woman portrait"
                  />
                  <blockquote className="mt-6 text-lg italic text-foreground">
                    "MomSkill benar-benar mengubah hidup saya. Saya bisa mendapatkan penghasilan tambahan sambil tetap mengurus anak-anak. Komunitasnya juga sangat membantu!"
                  </blockquote>
                  <cite className="mt-4 font-semibold not-italic">- Ibu Rina, Pengguna MomSkill</cite>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t">
        <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MomSkill. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
