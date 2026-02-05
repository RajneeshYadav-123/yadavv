import { Phone, MapPin, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-maroon-dark text-white">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-2">
              Yadav Decoration & Events
            </h3>
            <p className="text-gold text-lg font-medium mb-4">
              Decoration & Printing Press
            </p>
            <p className="text-white/70 mb-4">
              यादव  डेकोरेशन एवं प्रिंटिंग प्रेस
            </p>
            <p className="text-white/80 text-sm leading-relaxed">
              All types of wedding decoration & printing services available.
              <br />
              सभी प्रकार की शादी सजावट और प्रिंटिंग सेवाएं उपलब्ध।
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-gold mb-4">
              Contact Info
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                <div>
                  <a href="tel:6392441899" className="block hover:text-gold transition-colors">
                    6392441899
                  </a>
                  <a href="tel:9795380757" className="block hover:text-gold transition-colors">
                    9795380757
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                <p className="text-white/80">
                  Ward No. 02, Ahra Chauraha,
                  <br />
                  Near Munderwa–Basti
                </p>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-gold mb-4">
              Our Services
            </h4>
            <ul className="space-y-2 text-white/80">
              <li>• Wedding Bed Decoration</li>
              <li>• Jaimala / Jaimal Char</li>
              <li>• Wedding Stage Decoration</li>
              <li>• Wedding Card Printing</li>
              <li>• Banner, Flex & Poster</li>
              <li>• CSC Services</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Yadav Padav Decoration & Printing Press. All rights reserved.
          </p>
          <p className="text-white/60 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-festive-red fill-festive-red" /> for celebrations
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
