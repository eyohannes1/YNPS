import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function Features() {
  const [activeTab, setActiveTab] = useState<'mission' | 'expertise' | 'values'>('mission');

  const tabs = {
    mission: {
      title: 'Our Mission',
      content: 'At Neighborhood Pool Service, our mission is to provide fast, reliable, and high-quality pool services tailored to meet the unique needs of our customers. We strive to be your trusted partner in keeping your pool pristine.',
      points: ['Reliable, fast, and efficient service.', 'Affordable pricing, no surprises.', 'Skilled technicians, quality work.', 'Satisfaction guaranteed, every time.']
    },
    expertise: {
      title: 'Our Expertise',
      content: 'With decades of combined experience, our certified technicians handle everything from routine maintenance to complex equipment repairs and leak detection.',
      points: ['Advanced leak detection technology.', 'Energy-efficient equipment upgrades.', 'Comprehensive water chemistry balancing.', 'Saltwater system specialists.']
    },
    values: {
      title: 'Our Values',
      content: 'We believe in transparency, integrity, and treating every pool as if it were our own. Our commitment to excellence drives everything we do.',
      points: ['Honesty in pricing and recommendations.', 'Punctuality and respect for your time.', 'Continuous training and certification.', 'Eco-friendly practices and products.']
    }
  };

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1572331165267-854da2e10ccc?q=80&w=2070&auto=format&fit=crop"
              alt="Pool Technicians"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <div>
              <span className="text-sm font-bold tracking-widest uppercase text-accent-blue mb-2 block">Who We Are</span>
              <h2 className="text-4xl md:text-5xl font-serif text-dark-base leading-tight">
                Pool Solutions <br />
                <span className="italic text-primary-blue">for Every Home</span>
              </h2>
            </div>

            {/* Tabs */}
            <div className="flex gap-8 border-b border-black/10">
              {(Object.keys(tabs) as Array<keyof typeof tabs>).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-lg font-medium transition-colors relative ${
                    activeTab === tab ? 'text-primary-blue' : 'text-dark-base/60 hover:text-dark-base'
                  }`}
                >
                  {tabs[tab].title}
                  {activeTab === tab && (
                    <motion.div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-blue" layoutId="underline" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-6"
            >
              <p className="text-dark-base/70 leading-relaxed">
                {tabs[activeTab].content}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tabs[activeTab].points.map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-accent-blue shrink-0 mt-0.5" size={20} />
                    <span className="text-dark-base/80 text-sm">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-16 border-t border-black/5">
          <div className="flex flex-col items-center text-center gap-2">
            <span className="text-5xl font-serif font-bold text-dark-base">25+</span>
            <span className="text-sm text-dark-base/60 uppercase tracking-wider">Years of Experience</span>
          </div>
          <div className="flex flex-col items-center text-center gap-2">
            <span className="text-5xl font-serif font-bold text-dark-base">98%</span>
            <span className="text-sm text-dark-base/60 uppercase tracking-wider">Customer Satisfaction</span>
          </div>
          <div className="flex flex-col items-center text-center gap-2">
            <span className="text-5xl font-serif font-bold text-dark-base">67+</span>
            <span className="text-sm text-dark-base/60 uppercase tracking-wider">Award-Winning Service</span>
          </div>
          <div className="flex flex-col items-center text-center gap-2">
            <span className="text-5xl font-serif font-bold text-dark-base">24/7</span>
            <span className="text-sm text-dark-base/60 uppercase tracking-wider">Emergency Services</span>
          </div>
        </div>
      </div>
    </section>
  );
}
