import { Button } from "@/components/ui/button";
import { Calendar, MapPin } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663205515626/P6RjUfMSQiR8aGuSvf7o3D/hero-background-Rk87PJ6kXSq9nPDmn6nEoL.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="container relative z-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="text-sm font-semibold">Evento em Destaque</span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              TechConf 2026 - Futuro da IA
            </h1>

            <p className="text-lg text-white/90 leading-relaxed">
              Conferência internacional sobre Inteligência Artificial e Machine Learning com os maiores especialistas do setor.
            </p>

            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-white/90">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">15 Abr 2026 às 09:00</span>
              </div>
              <div className="flex items-center gap-3 text-white/90">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">São Paulo, SP</span>
              </div>
            </div>

            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold mt-6">
              Inscreva-se Agora →
            </Button>
          </div>

          {/* Image */}
          <div className="relative h-96 md:h-full">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663205515626/P6RjUfMSQiR8aGuSvf7o3D/techconf-event-GCcLxp6nTSFd9HzoRCj3hg.webp"
              alt="TechConf 2026"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
