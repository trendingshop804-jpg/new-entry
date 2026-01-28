
import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Twitter, 
  Linkedin,
  Clock,
  Briefcase,
  DollarSign
} from 'lucide-react';
import Navbar from './components/Navbar';
import IdeaGenerator from './components/IdeaGenerator';
import { SERVICES, PORTFOLIO, TESTIMONIALS, COLORS } from './constants';

const App: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! Our team will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-[#FF8A00]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-72 h-72 bg-[#1E1E1E]/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-50 text-[#FF8A00] border border-orange-100 mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-[#FF8A00] mr-2 animate-pulse"></span>
              <span className="text-sm font-bold uppercase tracking-widest">Award Winning Design Agency</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-[#1E1E1E] leading-[1.1] mb-8">
              Impactful <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8A00] to-orange-400">Poster Designs</span> That Grow Your Business
            </h1>
            <p className="text-lg md:text-xl text-gray-500 mb-12 max-w-2xl leading-relaxed">
              Creative posters, banners, and marketing designs tailored specifically to elevate your brand identity and captivate your audience.
            </p>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a href="#contact" className="w-full sm:w-auto px-10 py-5 bg-[#FF8A00] text-white text-lg font-bold rounded-2xl hover:bg-orange-600 transition-all apple-shadow flex items-center justify-center group">
                Get Started Today
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#portfolio" className="w-full sm:w-auto px-10 py-5 bg-white border border-gray-200 text-[#1E1E1E] text-lg font-bold rounded-2xl hover:bg-gray-50 transition-all apple-shadow flex items-center justify-center">
                View Portfolio
              </a>
            </div>
          </div>

          <div className="mt-20 relative">
            <div className="bg-white rounded-[2rem] p-4 apple-shadow border border-gray-100">
               <img 
                src="https://picsum.photos/seed/mockup/1200/600" 
                alt="Website Mockup" 
                className="w-full h-auto rounded-[1.5rem] object-cover shadow-2xl"
               />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-10 rounded-3xl apple-shadow border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-orange-50 text-[#FF8A00] rounded-2xl flex items-center justify-center mb-6">
                <Star size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Creative Designs</h3>
              <p className="text-gray-500">Unique poster concepts that attract attention and leave a lasting impression.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl apple-shadow border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gray-50 text-[#1E1E1E] rounded-2xl flex items-center justify-center mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Fast Delivery</h3>
              <p className="text-gray-500">Quick turnaround time without sacrificing any bit of design quality.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl apple-shadow border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                <DollarSign size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Affordable Pricing</h3>
              <p className="text-gray-500">Premium design services with pricing optimized for startups and small businesses.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section id="portfolio" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Portfolio</h2>
              <p className="text-gray-500 text-lg max-w-xl">Explore our latest work across various industries and design styles.</p>
            </div>
            <a href="#" className="mt-6 md:mt-0 text-[#FF8A00] font-bold flex items-center hover:underline">
              View All Projects <ArrowRight size={18} className="ml-2" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-3xl mb-6 bg-gray-100 aspect-[4/5]">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                    <span className="text-white/70 text-sm font-medium mb-1 uppercase tracking-widest">{item.category}</span>
                    <h4 className="text-white text-2xl font-bold">{item.title}</h4>
                  </div>
                </div>
                <div className="flex justify-between items-center px-2">
                   <h4 className="text-[#1E1E1E] text-lg font-bold group-hover:text-[#FF8A00] transition-colors">{item.title}</h4>
                   <span className="text-gray-400 text-sm">{item.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Premium Design Services</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">We offer a wide range of graphic design services to help you communicate your message effectively.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white p-10 rounded-[2.5rem] apple-shadow border border-gray-100 hover:border-[#FF8A00]/30 transition-all flex flex-col h-full">
                <div className="w-14 h-14 bg-orange-50 text-[#FF8A00] rounded-2xl flex items-center justify-center mb-8">
                  {/* Icons would normally be dynamic based on service.icon mapping */}
                  <Briefcase size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-500 mb-8 flex-grow">{service.description}</p>
                <div className="flex items-center text-[#1E1E1E] font-bold group cursor-pointer hover:text-[#FF8A00]">
                  Learn More <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <IdeaGenerator />

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
          <div className="flex justify-center space-x-1 text-[#FF8A00] mb-4">
            <Star fill="#FF8A00" size={24} />
            <Star fill="#FF8A00" size={24} />
            <Star fill="#FF8A00" size={24} />
            <Star fill="#FF8A00" size={24} />
            <Star fill="#FF8A00" size={24} />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-10 rounded-3xl apple-shadow border border-gray-100">
              <p className="text-gray-600 italic mb-8">"{t.content}"</p>
              <div className="flex items-center">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full mr-4 object-cover" />
                <div className="text-left">
                  <h4 className="font-bold text-[#1E1E1E]">{t.name}</h4>
                  <p className="text-sm text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <h2 className="text-5xl font-bold mb-8">Let's Work Together</h2>
              <p className="text-xl text-gray-500 mb-12">Have a project in mind? Fill out the form and we'll get back to you within 24 hours.</p>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center apple-shadow mr-6 text-[#FF8A00]">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1E1E1E]">Email Us</h4>
                    <p className="text-gray-500">hello@visionaryposters.com</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center apple-shadow mr-6 text-[#FF8A00]">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1E1E1E]">Call Us</h4>
                    <p className="text-gray-500">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center apple-shadow mr-6 text-[#FF8A00]">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1E1E1E]">Our Studio</h4>
                    <p className="text-gray-500">123 Design Lane, Creative District, CA</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="bg-white p-10 rounded-[2.5rem] apple-shadow border border-gray-100">
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="Your Name"
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF8A00] transition-all"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                      <input 
                        required
                        type="email" 
                        placeholder="Your Email"
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF8A00] transition-all"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="Your Phone"
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF8A00] transition-all"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                    <textarea 
                      required
                      rows={5} 
                      placeholder="Tell us about your project..."
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF8A00] transition-all"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                  <button className="w-full py-5 bg-[#FF8A00] text-white text-lg font-bold rounded-2xl hover:bg-orange-600 transition-all apple-shadow">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E1E1E] text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-8">
                <div className="w-10 h-10 bg-[#FF8A00] rounded-lg rotate-12 flex items-center justify-center">
                  <span className="text-white font-bold -rotate-12">V</span>
                </div>
                <span className="text-2xl font-bold tracking-tight">VISIONARY</span>
              </div>
              <p className="text-gray-400 max-w-sm mb-8">
                We are a creative agency specializing in poster and graphic design that helps businesses stand out and grow.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#FF8A00] transition-colors"><Instagram size={20} /></a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#FF8A00] transition-colors"><Twitter size={20} /></a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#FF8A00] transition-colors"><Linkedin size={20} /></a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-8">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#ideas" className="hover:text-white transition-colors">AI Generator</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-8">Services</h4>
              <ul className="space-y-4 text-gray-400">
                {SERVICES.slice(0, 4).map(s => (
                  <li key={s.id}>{s.title}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <p>© 2024 Visionary Posters. All rights reserved.</p>
            <div className="flex space-x-8 mt-6 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
