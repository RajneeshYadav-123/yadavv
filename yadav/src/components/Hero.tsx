import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-wedding.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 md:pt-20 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Beautiful wedding stage decoration"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-dark/80 via-maroon/60 to-maroon-dark/90" />
        <div className="absolute inset-0 pattern-overlay opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-16 md:py-24 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/40 rounded-full px-4 py-2 mb-6 animate-fade-up backdrop-blur-sm">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
            <span className="text-gold text-sm font-medium">
             Ahra Chauraha, Near Munderwa–Basti
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6 animate-fade-up">
            Complete Wedding Decoration, Printing & CSC Services{" "}
            <span className="gold-text">Under One Roof</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8 animate-fade-up">
            <span className="font-hindi">यादव डेकोरेशन एवं प्रिंटिंग प्रेस</span>
            <br />
            <span className="text-gold-light"> R.K Yadav</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up">
            <a href="tel:6392441899">
              <Button variant="hero" size="xl" className="gap-3 w-full sm:w-auto">
                <Phone className="w-5 h-5" />
                Call: 6392441899
              </Button>
            </a>
            <a
              href="https://wa.me/916392441899?text=Hello%2C%20I%20want%20to%20enquire%20about%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="whatsapp" size="xl" className="gap-3 w-full sm:w-auto">
                <MessageCircle className="w-5 h-5" />
                WhatsApp Enquiry
              </Button>
            </a>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-3xl mx-auto">
            {[
              { icon: "🎊", text: "Wedding Decoration" },
              { icon: "🖨️", text: "Printing Services" },
              { icon: "📋", text: "CSC Services" },
              { icon: "🏛️", text: "Government Forms" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-gold/20 hover:border-gold/40 transition-all hover:bg-white/15"
              >
                <span className="text-3xl mb-2 block">{item.icon}</span>
                <span className="text-white text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 50L48 45.8C96 41.7 192 33.3 288 35.8C384 38.3 480 51.7 576 56.7C672 61.7 768 58.3 864 50C960 41.7 1056 28.3 1152 26.7C1248 25 1344 35 1392 40L1440 45V100H1392C1344 100 1248 100 1152 100C1056 100 960 100 864 100C768 100 672 100 576 100C480 100 384 100 288 100C192 100 96 100 48 100H0V50Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
