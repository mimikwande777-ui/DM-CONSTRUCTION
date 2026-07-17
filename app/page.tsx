'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { 
  Phone, MapPin, Clock, Star, Hammer, HardHat, 
  Ruler, CheckCircle, Menu, X, ArrowRight, ShieldCheck,
  Mail
} from 'lucide-react';

const REVIEWS = [
  {
    name: "Saralyn Durheim",
    date: "4 years ago",
    text: "David has the knowledge, skillset, and desire to do a quality job. I've used him for a number of small projects. Easy to discuss ideas with and the finished product is excellent.",
  },
  {
    name: "Aaron Agurto",
    date: "4 years ago",
    text: "David does BEAUTIFUL brickwork, very knowledgeable in all aspects of construction from the ground up! Call David, he'll hook you up!",
  },
  {
    name: "anne parker",
    date: "4 years ago",
    text: "Has done an excellent job on Multiple Projects on my property. I would Highly recommend for any job.",
  }
];

const SERVICES = [
  {
    title: "General Contracting",
    description: "Comprehensive management for your construction projects from start to finish.",
    icon: HardHat,
  },
  {
    title: "Custom Brickwork",
    description: "Expert masonry and beautiful brickwork for both structural and aesthetic applications.",
    icon: Hammer,
  },
  {
    title: "New Construction",
    description: "Building from the ground up with deep expertise in all aspects of structural development.",
    icon: Ruler,
  },
  {
    title: "Home Renovations",
    description: "High-quality upgrades and remodeling for small to large residential projects.",
    icon: CheckCircle,
  }
];

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate network request
    setTimeout(() => {
      setFormStatus('success');
      // Reset form after 3 seconds
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFD] font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[#FDFDFD]/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-12">
          <div className="flex justify-between items-center h-24">
            <div className="flex-shrink-0 flex items-baseline gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <div className="hidden">
                <HardHat className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter text-black">
                DM
              </span>
              <span className="text-sm uppercase tracking-[0.2em] font-medium text-gray-400">
                Construction
              </span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-10 text-xs uppercase tracking-widest font-semibold">
              <button onClick={() => scrollToSection('services')} className="hover:text-amber-600 transition-colors">Services</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-amber-600 transition-colors">About</button>
              <button onClick={() => scrollToSection('reviews')} className="hover:text-amber-600 transition-colors">Reviews</button>
              <a href="tel:+16267570954" className="bg-black text-white px-5 py-3 rounded-sm hover:bg-gray-800 transition-colors">
                Get Estimate
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-900 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#FDFDFD] border-t border-gray-100">
            <div className="px-4 pt-4 pb-6 space-y-4 text-xs uppercase tracking-widest font-semibold">
              <button onClick={() => scrollToSection('services')} className="block w-full text-left text-gray-600 hover:text-amber-600">Services</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left text-gray-600 hover:text-amber-600">About</button>
              <button onClick={() => scrollToSection('reviews')} className="block w-full text-left text-gray-600 hover:text-amber-600">Reviews</button>
              <a href="tel:+16267570954" className="block text-black">
                Call: (626) 757-0954
              </a>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <section className="relative bg-[#FDFDFD] overflow-hidden border-b border-gray-100">
          <div className="absolute inset-0 opacity-[0.03] grayscale">
            <Image
              src="https://picsum.photos/seed/construction9/1920/1080"
              alt="Construction Site"
              fill
              className="object-cover"
              priority
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-12 pt-24 pb-32 lg:pt-40 lg:pb-40">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 mb-8">
                <div className="flex text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                  5.0 Rated General Contractor
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tighter leading-[1.1] text-black mb-8">
                Quality Construction <br />
                <span className="font-serif italic text-amber-600">From the Ground Up.</span>
              </h1>
              <p className="text-lg text-gray-500 max-w-xl leading-relaxed mb-12">
                Expert general contracting, custom brickwork, and home renovations in San Gabriel, CA. Built on knowledge, skill, and a desire to do quality work.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <button onClick={() => scrollToSection('contact')} className="inline-flex justify-center items-center px-8 py-4 bg-black hover:bg-gray-800 text-white text-xs uppercase tracking-widest font-bold transition-all rounded-sm">
                  Get a Free Estimate
                </button>
                <a href="tel:+16267570954" className="inline-flex justify-center items-center gap-2 px-8 py-4 border border-gray-200 hover:border-black text-black text-xs uppercase tracking-widest font-bold transition-all rounded-sm">
                  <Phone className="w-4 h-4" />
                  (626) 757-0954
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Quick Info Bar */}
        <div className="bg-white border-b border-gray-100 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-gray-100">
              <div className="flex items-center justify-center md:justify-start gap-6 pt-4 md:pt-0">
                <MapPin className="w-6 h-6 text-gray-300" />
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Location</div>
                  <div className="text-sm font-medium text-black">1332 E Las Tunas Dr<br/>San Gabriel, CA</div>
                </div>
              </div>
              <div className="flex items-center justify-center md:justify-center gap-6 pt-4 md:pt-0 px-4">
                <Clock className="w-6 h-6 text-gray-300" />
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Hours</div>
                  <div className="text-sm font-medium text-black">Mon - Fri<br/>Open until 6:00 PM</div>
                </div>
              </div>
              <div className="flex items-center justify-center md:justify-end gap-6 pt-4 md:pt-0">
                <ShieldCheck className="w-6 h-6 text-gray-300" />
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Status</div>
                  <div className="text-sm font-medium text-black">Trusted & Reliable<br/>Top-rated contractor</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <section id="services" className="py-24 bg-gray-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div className="max-w-3xl mb-16">
              <h2 className="text-xs uppercase tracking-[0.2em] text-amber-600 font-bold mb-4">Our Services</h2>
              <h3 className="font-light text-4xl md:text-5xl text-black mb-6 tracking-tight">Comprehensive Construction</h3>
              <p className="text-gray-500 text-lg leading-relaxed">Whether it&apos;s a small repair or a ground-up build, we bring the same level of dedication and craftsmanship to every project.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-gray-100">
              {SERVICES.map((service, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-10 border-b border-r border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-10 h-10 mb-8 text-gray-300">
                    <service.icon className="w-full h-full" strokeWidth={1} />
                  </div>
                  <h4 className="text-lg font-medium text-black mb-4">{service.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About / Why Choose Us */}
        <section id="about" className="py-24 bg-[#FDFDFD] border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative aspect-[4/3] w-full border border-gray-100 p-2"
              >
                <div className="relative w-full h-full bg-gray-100">
                  <Image
                    src="https://picsum.photos/seed/masonry/800/800"
                    alt="Custom Brickwork"
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-xs uppercase tracking-[0.2em] text-amber-600 font-bold mb-4">About David & The Team</h2>
                <h3 className="font-light text-4xl md:text-5xl text-black mb-8 tracking-tight">Expertise You Can Build On</h3>
                <div className="space-y-6 text-gray-500 text-lg leading-relaxed font-light">
                  <p>
                    At DM Construction, we believe that quality workmanship speaks for itself. Led by David, our team brings deep knowledge and a specialized skillset to every job site.
                  </p>
                  <p>
                    From beautiful, precise brickwork to comprehensive general contracting from the ground up, we are dedicated to bringing your vision to life. We pride ourselves on being easy to discuss ideas with, ensuring the finished product is exactly what you need.
                  </p>
                  <ul className="space-y-4 pt-6 mt-6 border-t border-gray-100">
                    {[
                      "Highly rated by local residents (5.0 Stars)",
                      "Specialized in intricate brickwork & masonry",
                      "Capable of handling multiple projects simultaneously",
                      "Clear communication and transparent pricing"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <span className="text-xs text-amber-500 mt-1.5">◆</span>
                        <span className="text-black text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="py-24 bg-gray-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-xs uppercase tracking-[0.2em] text-amber-600 font-bold mb-4">Testimonials</h2>
                <h3 className="font-light text-4xl md:text-5xl text-black mb-6 tracking-tight">Verified Reviews</h3>
                <p className="text-gray-500 text-lg font-light">See why San Gabriel residents rate us 5.0 stars on Google.</p>
              </div>
              <div className="flex items-center gap-4 bg-white border border-gray-100 px-8 py-4">
                <div className="text-4xl font-light tracking-tighter text-black">5.0</div>
                <div>
                  <div className="flex text-amber-500 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-400">6 Google Reviews</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {REVIEWS.map((review, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-10 border border-gray-100 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex text-amber-500 mb-6">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                    <blockquote className="text-gray-800 font-serif italic text-lg leading-relaxed mb-8">
                      &quot;{review.text}&quot;
                    </blockquote>
                  </div>
                  <div className="flex items-center gap-4 border-t border-gray-50 pt-6">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 font-serif italic">
                      {review.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-black">{review.name}</div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-400">{review.date}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-[#FDFDFD] border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-amber-600 font-bold mb-4">Get In Touch</h2>
                <h3 className="font-light text-4xl md:text-5xl text-black mb-8 tracking-tight">Ready to start your project?</h3>
                <p className="text-gray-500 text-lg font-light mb-12 leading-relaxed">
                  Call David today to discuss your ideas, get a free quote, or schedule a site visit. We&apos;re ready to help bring your vision to life.
                </p>

                <div className="space-y-10">
                  <div className="flex items-start gap-6">
                    <div className="mt-1 text-gray-300">
                      <Phone className="w-6 h-6" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">Phone</div>
                      <a href="tel:+16267570954" className="text-xl font-medium text-black hover:text-amber-600 transition-colors">(626) 757-0954</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-6">
                    <div className="mt-1 text-gray-300">
                      <MapPin className="w-6 h-6" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">Location</div>
                      <a 
                        href="https://maps.google.com/?q=1332+E+Las+Tunas+Dr,+San+Gabriel,+CA+91776" 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-xl font-medium text-black hover:text-amber-600 transition-colors block leading-snug"
                      >
                        1332 E Las Tunas Dr<br />San Gabriel, CA 91776
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="mt-1 text-gray-300">
                      <Clock className="w-6 h-6" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">Business Hours</div>
                      <div className="text-xl font-medium text-black">Mon-Fri: Open until 6:00 PM</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Functional Form Demo */}
              <div className="bg-white p-10 border border-gray-100">
                <div className="mb-10">
                  <h4 className="font-light text-2xl text-black">Send a Message</h4>
                </div>
                
                {formStatus === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-gray-50 p-12 text-center border border-gray-100"
                  >
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-6" strokeWidth={1.5} />
                    <h5 className="text-lg font-medium text-black mb-2">Message Sent</h5>
                    <p className="text-sm text-gray-500">Thank you for reaching out. David will get back to you shortly.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-8">
                    <div>
                      <label htmlFor="name" className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3">Full Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        required
                        className="w-full pb-3 bg-transparent border-0 border-b border-gray-200 focus:outline-none focus:border-black outline-none transition-colors px-0 text-black text-sm"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div>
                        <label htmlFor="email" className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3">Email Address</label>
                        <input 
                          type="email" 
                          id="email" 
                          required
                          className="w-full pb-3 bg-transparent border-0 border-b border-gray-200 focus:outline-none focus:border-black outline-none transition-colors px-0 text-black text-sm"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3">Phone Number</label>
                        <input 
                          type="tel" 
                          id="phone" 
                          required
                          className="w-full pb-3 bg-transparent border-0 border-b border-gray-200 focus:outline-none focus:border-black outline-none transition-colors px-0 text-black text-sm"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3">Project Details</label>
                      <textarea 
                        id="message" 
                        rows={3}
                        required
                        className="w-full py-3 bg-transparent border-0 border-b border-gray-200 focus:outline-none focus:border-black outline-none transition-colors px-0 text-black text-sm resize-none"
                        placeholder="Tell us about what you need done..."
                      ></textarea>
                    </div>
                    <button 
                      type="submit" 
                      disabled={formStatus === 'submitting'}
                      className="w-full py-5 mt-4 bg-black hover:bg-gray-800 text-white text-xs uppercase tracking-widest font-bold transition-all disabled:opacity-70 flex items-center justify-center gap-3 rounded-sm"
                    >
                      {formStatus === 'submitting' ? 'Sending...' : 'Request Quote'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#FDFDFD] px-4 sm:px-12 py-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">© {new Date().getFullYear()} DM Construction. Lic. #4W3C+7F</p>
        <div className="flex gap-8">
          <span className="text-[10px] text-gray-400 uppercase tracking-widest hover:text-black transition-colors cursor-pointer">Instagram</span>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest hover:text-black transition-colors cursor-pointer">Houzz</span>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest hover:text-black transition-colors cursor-pointer">Yelp</span>
        </div>
      </footer>
    </div>
  );
}
