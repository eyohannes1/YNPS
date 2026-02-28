import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    id: 'emergency',
    title: 'Emergency Pool Repair',
    description: 'When a pool emergency strikes, you need fast and reliable service. Our emergency repair services are available 24/7 to handle any urgent issue, whether it\'s a burst pipe, severe leak, or pump failure.',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'maintenance',
    title: 'Weekly Maintenance',
    description: 'Keep your pool crystal clear year-round with our comprehensive weekly maintenance plans. We handle chemical balancing, skimming, vacuuming, and equipment checks so you can just enjoy the water.',
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'equipment',
    title: 'Equipment Upgrades',
    description: 'Upgrade to energy-efficient variable speed pumps, smart automation systems, and advanced heaters. Save money on utilities while enjoying a better swimming experience.',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'leak',
    title: 'Leak Detection',
    description: 'Losing water? Our advanced electronic leak detection pinpoints hidden leaks in your plumbing or shell without destructive searching, saving you time and money.',
    image: 'https://images.unsplash.com/photo-1560067174-c5a3a8f37060?q=80&w=2069&auto=format&fit=crop'
  }
];

export default function Services() {
  const [activeService, setActiveService] = useState(services[0]);

  return (
    <section id="services" className="py-32 bg-light-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-sm font-bold tracking-widest uppercase text-accent-blue mb-2 block">Our Services</span>
            <h2 className="text-4xl md:text-5xl font-serif text-dark-base leading-tight max-w-2xl">
              Reliable, Fast, and <br />
              <span className="italic text-primary-blue">Expert Pool Solutions</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary-blue text-white font-medium rounded-full hover:bg-primary-blue/90 transition-all shadow-md shadow-primary-blue/20 whitespace-nowrap"
          >
            View All Services
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          {/* Service List */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveService(service)}
                className={`flex items-center justify-between p-6 rounded-2xl transition-all text-left ${
                  activeService.id === service.id
                    ? 'bg-white shadow-xl shadow-black/5 text-primary-blue'
                    : 'hover:bg-white/50 text-dark-base/70'
                }`}
              >
                <span className="text-xl font-medium font-serif">{service.title}</span>
                <ArrowRight
                  size={20}
                  className={`transition-transform ${
                    activeService.id === service.id ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Service Display */}
          <div className="lg:col-span-8 relative rounded-3xl overflow-hidden aspect-[16/10] bg-dark-base shadow-2xl group">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-base via-dark-base/40 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                  <p className="text-white/90 text-lg md:text-xl leading-relaxed max-w-3xl mb-8">
                    {activeService.description}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center px-8 py-3 bg-accent-blue text-white font-medium rounded-full hover:bg-accent-blue/90 transition-all shadow-lg shadow-accent-blue/20"
                  >
                    Learn More
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
