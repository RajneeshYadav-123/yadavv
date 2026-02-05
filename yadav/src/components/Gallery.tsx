import { useState } from "react";
import { X } from "lucide-react";

import weddingBed from "@/assets/wedding-bed.jpg";
import jaimalaStage from "@/assets/jaimala-stage.jpg";
import weddingCards from "@/assets/wedding-cards.jpg";
import decoratedCar from "@/assets/decorated-car.jpg";
import mandapGate from "@/assets/mandap-gate.jpg";
import heroWedding from "@/assets/hero-wedding.jpg";

const galleryItems = [
  {
    src: weddingBed,
    alt: "Wedding Bed Decoration",
    title: "सेज सजावट",
    category: "Decoration",
  },
  {
    src: jaimalaStage,
    alt: "Jaimala Stage",
    title: "जयमाला स्टेज",
    category: "Stage",
  },
  {
    src: weddingCards,
    alt: "Wedding Cards",
    title: "शादी कार्ड",
    category: "Printing",
  },
  {
    src: decoratedCar,
    alt: "Decorated Wedding Car",
    title: "गाड़ी सजावट",
    category: "Decoration",
  },
  {
    src: mandapGate,
    alt: "Mandap Entry Gate",
    title: "मंडप प्रवेश द्वार",
    category: "Stage",
  },
  {
    src: heroWedding,
    alt: "Wedding Stage",
    title: "वेडिंग स्टेज",
    category: "Stage",
  },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-16 md:py-24 bg-cream-dark/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-gold-dark font-medium text-sm uppercase tracking-wider mb-3">
            Our Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary mb-4">
            Gallery
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse through our beautiful wedding decorations, printed materials 
            and event setups from recent celebrations.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedImage(item.src)}
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer shadow-card hover:shadow-hover transition-all duration-300"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block bg-gold/90 text-maroon-dark text-xs font-medium px-2 py-1 rounded mb-2">
                  {item.category}
                </span>
                <h3 className="text-white font-heading font-semibold text-lg">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gold transition-colors"
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Gallery preview"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
