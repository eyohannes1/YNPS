import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Emily Carter',
    role: 'Homeowner',
    content: 'Neighborhood Pool Service was an absolute lifesaver when my pool pump broke down in the middle of summer. I called them in a panic, and within an hour, a technician was at my door diagnosing the issue. They explained everything clearly.',
    source: 'Google',
    avatar: 'https://i.pravatar.cc/150?img=44'
  },
  {
    id: 2,
    name: 'Michael Thompson',
    role: 'Property Manager',
    content: 'Running a busy apartment complex means pool problems can\'t wait, and Neighborhood Pool understands that better than anyone. When our main filter clogged during peak hours, they sent a technician immediately.',
    source: 'Yelp',
    avatar: 'https://i.pravatar.cc/150?img=11'
  },
  {
    id: 3,
    name: 'Sarah Jenkins',
    role: 'Homeowner',
    content: 'We switched to Neighborhood Pool for our weekly maintenance and the difference is night and day. The water has never looked clearer, and their technicians are always polite, punctual, and professional.',
    source: 'Google',
    avatar: 'https://i.pravatar.cc/150?img=5'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-32 bg-dark-base text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-sm font-bold tracking-widest uppercase text-accent-blue mb-2 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight">
            What Our <span className="italic text-primary-blue">Customers Say</span>
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Carousel Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-16 z-10">
            <button onClick={prev} className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center backdrop-blur-md transition-colors border border-white/10">
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-16 z-10">
            <button onClick={next} className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center backdrop-blur-md transition-colors border border-white/10">
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Cards Container */}
          <div className="overflow-hidden px-4 py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl relative"
              >
                <div className="absolute -top-6 -left-6 w-16 h-16 bg-accent-blue rounded-full flex items-center justify-center shadow-lg">
                  <Quote size={28} className="text-white" fill="currentColor" />
                </div>

                <div className="flex gap-1 mb-6 text-accent-blue">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>

                <p className="text-dark-base/80 text-lg md:text-xl leading-relaxed mb-10 font-medium">
                  "{testimonials[currentIndex].content}"
                </p>

                <div className="flex items-center justify-between border-t border-black/10 pt-6">
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-primary-blue/20"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-dark-base font-serif font-bold text-lg">{testimonials[currentIndex].name}</h4>
                      <span className="text-dark-base/60 text-sm">{testimonials[currentIndex].role}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  currentIndex === idx ? 'bg-accent-blue w-8' : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
