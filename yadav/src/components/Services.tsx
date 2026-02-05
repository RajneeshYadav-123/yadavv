import { Heart, Flower2, Star, FileText, Printer, Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Heart,
    title: "Wedding Bed Decoration",
    titleHindi: "सेज सजावट",
    description: "Beautiful bridal bed decoration with flowers, drapes and romantic lighting for the special first night.",
    color: "text-festive-red",
    bgColor: "bg-festive-red/10",
  },
  {
    icon: Flower2,
    title: "Jaimala / Jaimal Char",
    titleHindi: "जयमाला चार डेकोरेशन",
    description: "Stunning varmala stage decoration with floral arches, elegant backdrops and traditional designs.",
    color: "text-festive-orange",
    bgColor: "bg-festive-orange/10",
  },
  {
    icon: Star,
    title: "Wedding Stage Decoration",
    titleHindi: "स्टेज सजावट",
    description: "Grand mandap and stage setups with flowers, lights, drapes and traditional Indian decor elements.",
    color: "text-gold-dark",
    bgColor: "bg-gold/10",
  },
  {
    icon: FileText,
    title: "Wedding Card Printing",
    titleHindi: "शादी कार्ड प्रिंटिंग",
    description: "Elegant wedding invitation cards in traditional and modern designs with premium printing quality.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Printer,
    title: "Banner, Flex & Poster",
    titleHindi: "बैनर, फ्लेक्स और पोस्टर",
    description: "High-quality banner, flex and poster printing for weddings, events, shops and businesses.",
    color: "text-maroon-light",
    bgColor: "bg-maroon/10",
  },
  {
    icon: Building2,
    title: "Common Service Centre",
    titleHindi: "CSC सेवाएं",
    description: "Complete CSC services including online forms, government services, printing and documentation.",
    color: "text-gold-dark",
    bgColor: "bg-gold/10",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-gold-dark font-medium text-sm uppercase tracking-wider mb-3">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary mb-4">
            हमारी सेवाएं
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From wedding decorations to printing services and government form assistance — 
            we provide complete solutions for all your celebration needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <Card
              key={idx}
              className="group relative overflow-hidden border-2 border-transparent hover:border-gold/30 transition-all duration-300 bg-gradient-card shadow-card hover:shadow-hover"
            >
              <CardContent className="p-6 md:p-8">
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${service.bgColor} ${service.color} mb-5 group-hover:scale-110 transition-transform`}
                >
                  <service.icon className="w-7 h-7" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-semibold text-foreground mb-1">
                  {service.title}
                </h3>
                <p className="text-gold-dark text-sm font-medium mb-3">
                  {service.titleHindi}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-gold opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CSC Sub-services */}
        <div className="mt-12 bg-gradient-card rounded-2xl p-6 md:p-8 border border-gold/20">
          <h3 className="text-xl md:text-2xl font-heading font-bold text-primary mb-6 text-center">
            CSC Services Include / CSC सेवाओं में शामिल
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "📝", text: "Online Forms", textHindi: "ऑनलाइन फॉर्म" },
              { icon: "🏛️", text: "Government Services", textHindi: "सरकारी सेवाएं" },
              { icon: "🖨️", text: "Printing", textHindi: "प्रिंटिंग" },
              { icon: "📄", text: "Documentation", textHindi: "दस्तावेज़ीकरण" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center p-4 rounded-xl bg-background/50 border border-gold/10 hover:border-gold/30 transition-all"
              >
                <span className="text-3xl mb-2">{item.icon}</span>
                <span className="font-medium text-foreground text-sm">{item.text}</span>
                <span className="text-gold-dark text-xs">{item.textHindi}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
