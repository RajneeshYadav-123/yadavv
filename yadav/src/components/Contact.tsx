import { Phone, MessageCircle, MapPin, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Contact = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-hero text-white relative overflow-hidden">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 pattern-overlay opacity-10" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-gold font-medium text-sm uppercase tracking-wider mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
            Contact Us / संपर्क करें
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            Ready to make your special day unforgettable? Contact us for bookings 
            and enquiries. We're here to help!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Contact Info Card */}
          <Card className="bg-white/10 backdrop-blur-sm border-gold/30">
            <CardContent className="p-6 md:p-8 space-y-6">
              {/* Owner */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <User className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-gold text-sm font-medium">Owner / मालिक</p>
                  <p className="text-white font-heading text-xl font-semibold">Ram Kumar Yadav</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-gold text-sm font-medium">Address / पता</p>
                  <p className="text-white text-lg">
                    Ward No. 02, Ahra Chauraha,
                    <br />
                    Near Munderwa–Basti
                  </p>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-gold text-sm font-medium">Phone / फ़ोन</p>
                  <p className="text-white text-lg">6392441899</p>
                  <p className="text-white text-lg">9795380757</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-gold text-sm font-medium">Working Hours</p>
                  <p className="text-white text-lg">Open Daily: 9 AM - 9 PM</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA Card */}
          <Card className="bg-white/10 backdrop-blur-sm border-gold/30">
            <CardContent className="p-6 md:p-8 flex flex-col justify-center h-full space-y-6">
              <div className="text-center mb-4">
                <h3 className="text-2xl font-heading font-bold text-white mb-2">
                  Book Your Event Today!
                </h3>
                <p className="text-white/80">
                  अभी संपर्क करें और अपने इवेंट की बुकिंग कराएं
                </p>
              </div>

              {/* Call Buttons */}
              <div className="space-y-3">
                <a href="tel:6392441899" className="block">
                  <Button variant="hero" size="xl" className="w-full gap-3">
                    <Phone className="w-5 h-5" />
                    Call: 6392441899
                  </Button>
                </a>
                <a href="tel:9795380757" className="block">
                  <Button variant="heroOutline" size="xl" className="w-full gap-3">
                    <Phone className="w-5 h-5" />
                    Call: 9795380757
                  </Button>
                </a>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/916392441899?text=Hello%2C%20I%20want%20to%20enquire%20about%20your%20wedding%20decoration%20and%20printing%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button variant="whatsapp" size="xl" className="w-full gap-3">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Enquiry
                </Button>
              </a>

              <p className="text-center text-white/60 text-sm">
                We typically respond within 1 hour during business hours
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
