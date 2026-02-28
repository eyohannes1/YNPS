import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-light-bg -z-10 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-12"
          >
            <div>
              <span className="text-sm font-bold tracking-widest uppercase text-accent-blue mb-2 block">Get In Touch</span>
              <h2 className="text-4xl md:text-5xl font-serif text-dark-base leading-tight mb-6">
                Ready for a <br />
                <span className="italic text-primary-blue">Perfect Pool?</span>
              </h2>
              <p className="text-dark-base/70 text-lg leading-relaxed max-w-md">
                Contact us today for a free estimate. Our team is ready to provide fast, reliable solutions for all your pool needs.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-light-bg flex items-center justify-center shrink-0">
                  <Phone className="text-primary-blue" size={24} />
                </div>
                <div>
                  <h4 className="text-dark-base font-serif font-bold text-xl mb-1">Call Us</h4>
                  <p className="text-dark-base/70">(480) 799-1169</p>
                  <p className="text-sm text-accent-blue mt-1">24/7 Emergency Service Available</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-light-bg flex items-center justify-center shrink-0">
                  <Mail className="text-primary-blue" size={24} />
                </div>
                <div>
                  <h4 className="text-dark-base font-serif font-bold text-xl mb-1">Email Us</h4>
                  <p className="text-dark-base/70">ynps78@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-light-bg flex items-center justify-center shrink-0">
                  <MapPin className="text-primary-blue" size={24} />
                </div>
                <div>
                  <h4 className="text-dark-base font-serif font-bold text-xl mb-1">Service Area</h4>
                  <p className="text-dark-base/70">Serving the Maricopa County and surround cities.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-black/5 relative z-10"
          >
            <h3 className="text-2xl font-serif text-dark-base mb-8">Request a Free Quote</h3>
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-dark-base/80">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full px-4 py-3 rounded-xl bg-light-bg border-none focus:ring-2 focus:ring-primary-blue/50 outline-none transition-all"
                    placeholder="John"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-dark-base/80">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full px-4 py-3 rounded-xl bg-light-bg border-none focus:ring-2 focus:ring-primary-blue/50 outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-dark-base/80">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-xl bg-light-bg border-none focus:ring-2 focus:ring-primary-blue/50 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="service" className="text-sm font-medium text-dark-base/80">Service Needed</label>
                <select
                  id="service"
                  className="w-full px-4 py-3 rounded-xl bg-light-bg border-none focus:ring-2 focus:ring-primary-blue/50 outline-none transition-all text-dark-base/80"
                >
                  <option>Weekly Maintenance</option>
                  <option>Equipment Repair</option>
                  <option>Leak Detection</option>
                  <option>Emergency Service</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-dark-base/80">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-light-bg border-none focus:ring-2 focus:ring-primary-blue/50 outline-none transition-all resize-none"
                  placeholder="Tell us about your pool needs..."
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-primary-blue text-white font-medium rounded-xl hover:bg-primary-blue/90 transition-all shadow-lg shadow-primary-blue/20 mt-2"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
