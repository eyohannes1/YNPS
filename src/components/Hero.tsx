import { CheckCircle2, Star, Phone, Mail, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center bg-dark-base overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop"
          alt="Clean Swimming Pool"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-base via-dark-base/90 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-8 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md w-fit">
            <span className="flex h-2 w-2 rounded-full bg-accent-blue animate-pulse" />
            <span className="text-xs font-medium text-white/80 uppercase tracking-wider">Your Trusted Pool Experts</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif text-white leading-[1.1] tracking-tight">
            Fast Solutions for <br />
            <span className="italic font-light text-white/90">Pool Problems</span>
          </h1>

          <p className="text-lg text-white/70 font-sans leading-relaxed max-w-xl">
            Fast, reliable, and affordable pool service to keep your pool crystal clear—no matter the issue.
          </p>

          <div className="flex flex-col gap-3 pt-2 pb-2">
            <a href="tel:4807991169" className="text-white/90 font-medium flex items-center gap-3 hover:text-accent-blue transition-colors w-fit">
              <Phone size={18} className="text-accent-blue" /> (480) 799-1169
            </a>
            <a href="mailto:ynps78@gmail.com" className="text-white/90 font-medium flex items-center gap-3 hover:text-accent-blue transition-colors w-fit">
              <Mail size={18} className="text-accent-blue" /> ynps78@gmail.com
            </a>
            <span className="text-white/90 font-medium flex items-center gap-3">
              <MapPin size={18} className="text-accent-blue" /> Serving the Maricopa County and surround cities
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary-blue text-white font-medium rounded-full hover:bg-primary-blue/90 transition-all shadow-lg shadow-primary-blue/20 text-lg"
            >
              Get a Free Quote
            </a>
            <a
              href="tel:4807991169"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/5 text-white font-medium rounded-full border border-white/10 hover:bg-white/10 transition-all backdrop-blur-md text-lg"
            >
              Call Us
            </a>
          </div>

          {/* Social Proof Mini */}
          <div className="flex items-center gap-6 pt-8 border-t border-white/10 mt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/100?img=${i + 10}`}
                  alt="Customer"
                  className="w-10 h-10 rounded-full border-2 border-dark-base"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-accent-blue">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <span className="text-sm text-white/60 font-medium">130K+ Customer Reviews</span>
            </div>
          </div>
        </motion.div>

        {/* Badges / Floating Elements */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="hidden lg:flex flex-col items-end justify-end h-full relative"
        >
          <div className="absolute bottom-0 right-0 bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl max-w-md w-full shadow-2xl">
            <h3 className="text-white font-serif text-xl mb-6">Recognized for Excellence in Pool Services!</h3>
            <div className="grid grid-cols-3 gap-4">
              {/* Badges placeholders */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <CheckCircle2 className="text-accent-blue" size={24} />
                </div>
                <span className="text-[10px] text-white/60 uppercase tracking-wider text-center">CPO Certified</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <CheckCircle2 className="text-accent-blue" size={24} />
                </div>
                <span className="text-[10px] text-white/60 uppercase tracking-wider text-center">Insured</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <span className="font-serif text-xl text-white font-bold">A+</span>
                </div>
                <span className="text-[10px] text-white/60 uppercase tracking-wider text-center">BBB Rated</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
