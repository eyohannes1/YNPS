import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-base text-white/80 py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-blue flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12h20" />
                  <path d="M12 2v20" />
                  <path d="m4.93 4.93 14.14 14.14" />
                  <path d="m4.93 19.07 14.14-14.14" />
                </svg>
              </div>
              <span className="font-serif font-semibold text-xl tracking-tight text-white">Neighborhood Pool</span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Fast, reliable, and expert pool solutions for every home. Your trusted partner in keeping your pool pristine year-round.
            </p>
            <div className="flex items-center gap-4 text-white/40">
              <a href="#" className="hover:text-accent-blue transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-accent-blue transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-accent-blue transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-accent-blue transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif font-bold text-lg text-white">Quick Links</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              <li><a href="#about" className="hover:text-primary-blue transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-primary-blue transition-colors">Our Services</a></li>
              <li><a href="#testimonials" className="hover:text-primary-blue transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-primary-blue transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary-blue transition-colors">Get a Quote</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif font-bold text-lg text-white">Our Services</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              <li><a href="#" className="hover:text-primary-blue transition-colors">Emergency Repair</a></li>
              <li><a href="#" className="hover:text-primary-blue transition-colors">Weekly Maintenance</a></li>
              <li><a href="#" className="hover:text-primary-blue transition-colors">Equipment Upgrades</a></li>
              <li><a href="#" className="hover:text-primary-blue transition-colors">Leak Detection</a></li>
              <li><a href="#" className="hover:text-primary-blue transition-colors">Water Testing</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif font-bold text-lg text-white">Contact Info</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <span className="text-accent-blue font-bold">A:</span>
                <span>Serving the Maricopa County<br />and surround cities</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-blue font-bold">P:</span>
                <span>(480) 799-1169</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-blue font-bold">E:</span>
                <span>ynps78@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-xs text-white/40 gap-4">
          <p>&copy; {new Date().getFullYear()} Your Neighborhood Pool Service. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
