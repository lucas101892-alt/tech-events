import EventCard from "./EventCard";

const events = [
  {
    id: "1",
    title: "TechConf 2026 - Futuro da IA",
    description: "Conferência internacional sobre Inteligência Artificial e Machine Learning",
    category: "ai",
    categoryLabel: "Inteligência Artificial",
    date: "15 Abr 2026",
    time: "09:00",
    location: "São Paulo, SP",
    price: "R$ 350,00",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663205515626/P6RjUfMSQiR8aGuSvf7o3D/ai-workshop-C37KvX6p5iyQRY6qVhamvz.webp",
  },
  {
    id: "2",
    title: "Workshop: Deep Learning na Prática",
    description: "Aprenda a construir redes neurais do zero",
    category: "ai",
    categoryLabel: "Inteligência Artificial",
    date: "22 Abr 2026",
    time: "14:00",
    location: "Rio de Janeiro, RJ",
    price: "R$ 180,00",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663205515626/P6RjUfMSQiR8aGuSvf7o3D/ai-workshop-C37KvX6p5iyQRY6qVhamvz.webp",
  },
  {
    id: "3",
    title: "DevSummit - Web Development",
    description: "As últimas tendências em desenvolvimento web",
    category: "web",
    categoryLabel: "Desenvolvimento Web",
    date: "05 Mai 2026",
    time: "10:00",
    location: "Belo Horizonte, MG",
    price: "R$ 250,00",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663205515626/P6RjUfMSQiR8aGuSvf7o3D/web-development-ccGorDanNKy9twBWsrqfyE.webp",
  },
  {
    id: "4",
    title: "Data Science Bootcamp 2026",
    description: "Imersão completa em ciência de dados e análise",
    category: "data",
    categoryLabel: "Data Science",
    date: "12 Mai 2026",
    time: "08:00",
    location: "Curitiba, PR",
    price: "R$ 450,00",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663205515626/P6RjUfMSQiR8aGuSvf7o3D/data-science-LYNDuVBCPxoLdomyFdkANB.png",
  },
  {
    id: "5",
    title: "Mobile Dev Conference 2026",
    description: "React Native, Flutter e desenvolvimento mobile moderno",
    category: "mobile",
    categoryLabel: "Mobile",
    date: "20 Mai 2026",
    time: "09:30",
    location: "Porto Alegre, RS",
    price: "R$ 300,00",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663205515626/P6RjUfMSQiR8aGuSvf7o3D/web-development-ccGorDanNKy9twBWsrqfyE.webp",
  },
  {
    id: "6",
    title: "Cybersecurity Summit 2026",
    description: "Segurança da informação e proteção de dados",
    category: "security",
    categoryLabel: "Segurança",
    date: "28 Mai 2026",
    time: "13:00",
    location: "Brasília, DF",
    price: "R$ 400,00",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663205515626/P6RjUfMSQiR8aGuSvf7o3D/ai-workshop-C37KvX6p5iyQRY6qVhamvz.webp",
  },
  {
    id: "7",
    title: "Cloud Computing & DevOps",
    description: "AWS, Azure, Google Cloud e práticas DevOps",
    category: "cloud",
    categoryLabel: "Cloud & DevOps",
    date: "03 Jun 2026",
    time: "10:00",
    location: "Florianópolis, SC",
    price: "R$ 320,00",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663205515626/P6RjUfMSQiR8aGuSvf7o3D/data-science-LYNDuVBCPxoLdomyFdkANB.png",
  },
  {
    id: "8",
    title: "Blockchain & Web3 Experience",
    description: "Descentralização, criptomoedas e o futuro da web",
    category: "blockchain",
    categoryLabel: "Blockchain",
    date: "15 Jun 2026",
    time: "14:30",
    location: "Online",
    price: "Gratuito",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663205515626/P6RjUfMSQiR8aGuSvf7o3D/web-development-ccGorDanNKy9twBWsrqfyE.webp",
  },
];

interface EventsGridProps {
  selectedCategory?: string;
  searchTerm?: string;
}

export default function EventsGrid({ selectedCategory = "all", searchTerm = "" }: EventsGridProps) {
  const filteredEvents = events.filter((event) => {
    const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
    const matchesSearch =
      searchTerm === "" ||
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="container">
        <div className="mb-8">
          <h2 className="font-display text-3xl font-bold text-foreground mb-2">Todos os Eventos</h2>
          <p className="text-muted-foreground">{filteredEvents.length} eventos encontrados</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">Nenhum evento encontrado.</p>
          </div>
        )}
      </div>
    </section>
  );
}
