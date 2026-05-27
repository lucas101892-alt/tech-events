import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Heart } from "lucide-react";
import { useState } from "react";

interface EventCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  categoryLabel: string;
  date: string;
  time: string;
  location: string;
  price: string;
  image: string;
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  ai: { bg: "bg-blue-100", text: "text-blue-700" },
  web: { bg: "bg-purple-100", text: "text-purple-700" },
  data: { bg: "bg-indigo-100", text: "text-indigo-700" },
  mobile: { bg: "bg-cyan-100", text: "text-cyan-700" },
  security: { bg: "bg-red-100", text: "text-red-700" },
  cloud: { bg: "bg-green-100", text: "text-green-700" },
  blockchain: { bg: "bg-amber-100", text: "text-amber-700" },
};

export default function EventCard({
  id,
  title,
  description,
  category,
  categoryLabel,
  date,
  time,
  location,
  price,
  image,
}: EventCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const colors = categoryColors[category] || categoryColors.ai;

  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Category Badge */}
        <div className={`absolute top-4 left-4 ${colors.bg} ${colors.text} px-3 py-1 rounded-full text-xs font-semibold`}>
          {categoryLabel}
        </div>
        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorited(!isFavorited)}
          className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isFavorited ? "fill-red-500 text-red-500" : "text-gray-400"
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-display font-bold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
          {description}
        </p>

        {/* Event Details */}
        <div className="space-y-2 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{date} às {time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground">A partir de</p>
            <p className="text-lg font-bold text-primary">{price}</p>
          </div>
          <Button size="sm" variant="outline" className="border-primary text-primary hover:bg-primary/5">
            Ver Mais
          </Button>
        </div>
      </div>
    </div>
  );
}
