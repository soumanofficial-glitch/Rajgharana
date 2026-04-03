/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Phone, MapPin, ArrowRight, ChevronLeft, ChevronRight, 
  Star, CheckCircle2, Building2, Users2, Ruler, Landmark, 
  MessageSquare, Instagram, Facebook, Twitter, Linkedin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Mock Data ---
const PROJECTS = [
  {
    id: 1,
    title: "The Golden Crest",
    location: "Beverly Hills, CA",
    price: "$12,500,000",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000",
    badge: "Featured",
    features: ["6 Bedrooms", "8 Bathrooms", "12,000 Sq.ft", "Infinity Pool"],
    description: "A masterpiece of modern architecture, The Golden Crest offers unparalleled luxury with panoramic views of the city. Every detail has been meticulously crafted to provide the ultimate living experience.",
    amenities: ["Private Cinema", "Wine Cellar", "Smart Home System", "Gym & Spa", "Guest House"],
    nearby: [
      { place: "Rodeo Drive", distance: "0.5 miles" },
      { place: "Cedars-Sinai", distance: "2.1 miles" },
      { place: "LAX Airport", distance: "12 miles" }
    ]
  },
  {
    id: 2,
    title: "Azure Bay Villa",
    location: "Malibu, CA",
    price: "$8,900,000",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000",
    badge: "New Launch",
    features: ["4 Bedrooms", "5 Bathrooms", "6,500 Sq.ft", "Beach Access"],
    description: "Located on the pristine shores of Malibu, Azure Bay Villa is a sanctuary of peace and elegance. Wake up to the sound of waves and enjoy sunset views from your private terrace.",
    amenities: ["Private Beach", "Outdoor Kitchen", "Fire Pit", "Home Office", "Solar Powered"],
    nearby: [
      { place: "Malibu Pier", distance: "1.2 miles" },
      { place: "Pepperdine University", distance: "3.5 miles" },
      { place: "Santa Monica", distance: "15 miles" }
    ]
  },
  {
    id: 3,
    title: "Skyline Penthouse",
    location: "Downtown LA",
    price: "$5,200,000",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000",
    badge: "Limited Edition",
    features: ["3 Bedrooms", "4 Bathrooms", "4,200 Sq.ft", "360° Views"],
    description: "Experience the height of urban luxury in this stunning penthouse. Featuring double-height ceilings and floor-to-ceiling windows, the city is your backdrop.",
    amenities: ["Rooftop Garden", "Concierge Service", "Valet Parking", "Indoor Pool", "Library"],
    nearby: [
      { place: "Staples Center", distance: "0.3 miles" },
      { place: "Walt Disney Concert Hall", distance: "1.5 miles" },
      { place: "Union Station", distance: "2.8 miles" }
    ]
  }
];

const OFFERS = [
  {
    title: "Early Bird Discount",
    description: "Get up to 10% off on pre-launch bookings for our upcoming projects.",
    badge: "Save 10%",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Zero Brokerage",
    description: "Book directly with us and save on brokerage fees for all premium listings.",
    badge: "Limited Time",
    image: "https://images.unsplash.com/photo-1582408921715-18e7806365c1?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Luxury Interior Pack",
    description: "Complimentary premium interior design package for selected villas.",
    badge: "Free Gift",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600"
  }
];

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentOffer, setCurrentOffer] = useState(0);
  
  // Scroll reveal logic
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (revealTop < windowHeight - revealPoint) {
          reveal.classList.add('active');
        }
      });
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  const showPage = (pageId: string) => {
    setActivePage(pageId);
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  };

  const openProject = (project: any) => {
    setSelectedProject(project);
    setActivePage('project-detail');
    window.scrollTo(0, 0);
  };

  // --- Components ---

  const Navbar = () => (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center cursor-pointer" onClick={() => showPage('home')}>
          <Building2 className={`w-8 h-8 mr-2 ${scrolled ? 'text-accent' : 'text-white'}`} />
          <span className={`text-2xl font-serif font-bold tracking-tighter ${scrolled ? 'text-dark' : 'text-white'}`}>LUXE<span className="text-accent">ESTATE</span></span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          {['home', 'about', 'projects', 'blogs', 'contact'].map(page => (
            <button 
              key={page}
              onClick={() => showPage(page)}
              className={`capitalize text-sm font-medium tracking-widest transition-colors hover:text-accent ${activePage === page ? 'text-accent' : (scrolled ? 'text-dark' : 'text-white')}`}
            >
              {page}
            </button>
          ))}
          <button className="btn-primary text-xs tracking-widest">BOOK SITE VISIT</button>
        </div>
        
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className={scrolled ? 'text-dark' : 'text-white'} /> : <Menu className={scrolled ? 'text-dark' : 'text-white'} />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-8 flex flex-col items-center space-y-6 md:hidden"
          >
            {['home', 'about', 'projects', 'blogs', 'contact'].map(page => (
              <button 
                key={page}
                onClick={() => showPage(page)}
                className={`capitalize text-lg font-serif ${activePage === page ? 'text-accent' : 'text-dark'}`}
              >
                {page}
              </button>
            ))}
            <button className="btn-primary w-4/5">BOOK SITE VISIT</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );

  const Hero = () => (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover hero-bg" 
          alt="Luxury Mansion"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block text-accent tracking-[0.3em] text-xs font-bold mb-6 uppercase"
        >
          Redefining Modern Living
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 leading-tight"
        >
          Discover Your <span className="italic font-light">Dream</span> Sanctuary
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-lg md:text-xl font-light mb-10 text-white/80 max-w-2xl mx-auto"
        >
          Explore our exclusive collection of high-end properties designed for those who demand nothing but the best.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button onClick={() => showPage('projects')} className="btn-primary w-full sm:w-auto">EXPLORE PROJECTS</button>
          <button onClick={() => showPage('contact')} className="btn-outline w-full sm:w-auto">CONTACT US</button>
        </motion.div>
      </div>
      
      {/* Trust Stats */}
      <div className="absolute bottom-0 left-0 w-full bg-white/10 backdrop-blur-sm py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Happy Families", value: "2,500+" },
            { label: "Sq.ft Delivered", value: "15M+" },
            { label: "Years of Trust", value: "25+" },
            { label: "Banking Partners", value: "12+" }
          ].map((stat, i) => (
            <div key={i} className="text-white">
              <div className="text-2xl font-serif font-bold text-accent">{stat.value}</div>
              <div className="text-[10px] tracking-widest uppercase opacity-60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const Marquee = () => (
    <div className="bg-dark py-4 overflow-hidden border-y border-accent/20">
      <div className="marquee-content">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-white/40 text-sm tracking-[0.5em] uppercase mx-12 whitespace-nowrap">
            Luxury Real Estate • Premium Locations • Modern Architecture • Sustainable Living • 
          </span>
        ))}
      </div>
    </div>
  );

  const OffersCarousel = () => (
    <section className="section-padding bg-bg-alt overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12 reveal">
          <div>
            <span className="text-accent tracking-widest text-xs font-bold uppercase">Exclusive Deals</span>
            <h2 className="text-4xl md:text-5xl mt-2">Limited Time Offers</h2>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => setCurrentOffer(prev => Math.max(0, prev - 1))}
              className="w-12 h-12 border border-dark/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => setCurrentOffer(prev => Math.min(OFFERS.length - 1, prev + 1))}
              className="w-12 h-12 border border-dark/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        
        <div className="relative">
          <div 
            className="flex transition-transform duration-500 ease-out gap-6"
            style={{ transform: `translateX(-${currentOffer * (100 / 3)}%)` }}
          >
            {OFFERS.map((offer, i) => (
              <div key={i} className="min-w-full md:min-w-[calc(33.33%-1rem)] reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="card group p-0 overflow-hidden h-full flex flex-col">
                  <div className="relative h-64 overflow-hidden">
                    <img src={offer.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={offer.title} referrerPolicy="no-referrer" />
                    <div className="absolute top-4 left-4 bg-accent text-white text-[10px] font-bold tracking-widest px-3 py-1 uppercase">
                      {offer.badge}
                    </div>
                  </div>
                  <div className="p-8 flex-grow">
                    <h3 className="text-2xl mb-4">{offer.title}</h3>
                    <p className="text-muted text-sm leading-relaxed mb-6">{offer.description}</p>
                    <button className="text-accent text-xs font-bold tracking-widest flex items-center group-hover:translate-x-2 transition-transform">
                      KNOW MORE <ArrowRight size={14} className="ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex justify-center mt-10 space-x-2">
          {OFFERS.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentOffer(i)}
              className={`w-2 h-2 rounded-full transition-all ${currentOffer === i ? 'bg-accent w-8' : 'bg-dark/20'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );

  const ProjectsSection = () => (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="text-accent tracking-widest text-xs font-bold uppercase">Our Portfolio</span>
          <h2 className="text-4xl md:text-5xl mt-2">Signature Projects</h2>
          <p className="text-muted mt-4 max-w-2xl mx-auto">Discover our most iconic developments that have redefined the skyline and set new benchmarks in luxury.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured Large Card */}
          <div className="lg:row-span-2 reveal">
            <div className="card p-0 overflow-hidden group h-full flex flex-col">
              <div className="relative h-[400px] lg:h-full overflow-hidden">
                <img src={PROJECTS[0].image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={PROJECTS[0].title} referrerPolicy="no-referrer" />
                <div className="absolute top-6 left-6 bg-accent text-white text-xs font-bold tracking-widest px-4 py-2 uppercase">
                  {PROJECTS[0].badge}
                </div>
                <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="flex items-center text-accent mb-2">
                        <MapPin size={14} className="mr-1" />
                        <span className="text-[10px] tracking-widest uppercase">{PROJECTS[0].location}</span>
                      </div>
                      <h3 className="text-3xl font-serif">{PROJECTS[0].title}</h3>
                    </div>
                    <div className="text-2xl font-serif text-accent">{PROJECTS[0].price}</div>
                  </div>
                </div>
              </div>
              <div className="p-8 bg-white">
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {PROJECTS[0].features.map((f, i) => (
                    <div key={i} className="flex items-center text-muted text-xs">
                      <CheckCircle2 size={14} className="text-accent mr-2" />
                      {f}
                    </div>
                  ))}
                </div>
                <button onClick={() => openProject(PROJECTS[0])} className="btn-primary w-full">VIEW DETAILS</button>
              </div>
            </div>
          </div>
          
          {/* Small Cards */}
          {PROJECTS.slice(1).map((project, i) => (
            <div key={project.id} className="reveal" style={{ transitionDelay: `${(i + 1) * 200}ms` }}>
              <div className="card p-0 overflow-hidden group flex flex-col md:flex-row h-full">
                <div className="relative w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                  <img src={project.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={project.title} referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-dark/80 text-white text-[10px] font-bold tracking-widest px-3 py-1 uppercase">
                    {project.badge}
                  </div>
                </div>
                <div className="p-8 w-full md:w-1/2 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center text-accent mb-2">
                      <MapPin size={12} className="mr-1" />
                      <span className="text-[10px] tracking-widest uppercase">{project.location}</span>
                    </div>
                    <h3 className="text-xl mb-2">{project.title}</h3>
                    <div className="text-lg font-serif text-accent mb-4">{project.price}</div>
                    <div className="space-y-2 mb-6">
                      {project.features.slice(0, 3).map((f, i) => (
                        <div key={i} className="flex items-center text-muted text-[10px]">
                          <CheckCircle2 size={12} className="text-accent mr-2" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                  <button onClick={() => openProject(project)} className="text-dark text-xs font-bold tracking-widest flex items-center hover:text-accent transition-colors">
                    VIEW DETAILS <ArrowRight size={14} className="ml-2" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const WhyChooseUs = () => (
    <section className="section-padding bg-bg-light">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="text-accent tracking-widest text-xs font-bold uppercase">Our Excellence</span>
          <h2 className="text-4xl md:text-5xl mt-2">Why Choose LuxeEstate</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { 
              num: "01", 
              icon: <Building2 className="w-10 h-10 text-accent" />, 
              title: "Prime Locations", 
              desc: "We select only the most prestigious addresses that offer both lifestyle and high investment returns." 
            },
            { 
              num: "02", 
              icon: <CheckCircle2 className="w-10 h-10 text-accent" />, 
              title: "Unmatched Quality", 
              desc: "Our construction standards exceed industry norms, using premium materials and cutting-edge technology." 
            },
            { 
              num: "03", 
              icon: <Users2 className="w-10 h-10 text-accent" />, 
              title: "Expert Advisory", 
              desc: "Our team of seasoned real estate experts provides personalized guidance through every step of your journey." 
            }
          ].map((item, i) => (
            <div key={i} className="relative group reveal" style={{ transitionDelay: `${i * 200}ms` }}>
              <div className="absolute -top-10 -left-4 text-8xl font-serif font-bold text-dark/5 select-none">{item.num}</div>
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-2xl mb-4">{item.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              <div className="w-0 h-1 bg-accent mt-6 transition-all duration-500 group-hover:w-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const StatsSection = () => (
    <section className="py-24 bg-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="Background" referrerPolicy="no-referrer" />
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
        {[
          { label: "Years Experience", value: "25+" },
          { label: "Completed Projects", value: "150+" },
          { label: "Awards Won", value: "45+" },
          { label: "Happy Clients", value: "5k+" }
        ].map((stat, i) => (
          <div key={i} className="reveal group" style={{ transitionDelay: `${i * 100}ms` }}>
            <div className="text-5xl md:text-6xl font-serif font-bold text-accent mb-2 group-hover:scale-110 transition-transform duration-500">{stat.value}</div>
            <div className="text-xs tracking-[0.3em] uppercase text-white/60">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );

  const LocationSection = () => (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <span className="text-accent tracking-widest text-xs font-bold uppercase">Strategic Connectivity</span>
            <h2 className="text-4xl md:text-5xl mt-2 mb-8">Prime Location Advantage</h2>
            <p className="text-muted mb-10">Our projects are strategically located to ensure you are always close to what matters most. From business hubs to leisure zones, everything is within reach.</p>
            
            <div className="space-y-6">
              {[
                { name: "International Airport", dist: "15 Mins Drive", icon: <Building2 size={18} /> },
                { name: "Central Business District", dist: "10 Mins Drive", icon: <Building2 size={18} /> },
                { name: "Premium Shopping Mall", dist: "5 Mins Walk", icon: <Building2 size={18} /> },
                { name: "Elite International School", dist: "8 Mins Drive", icon: <Building2 size={18} /> }
              ].map((loc, i) => (
                <div key={i} className="flex items-center justify-between p-4 border-b border-dark/5 hover:bg-bg-light transition-colors">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-accent/10 text-accent flex items-center justify-center mr-4">
                      {loc.icon}
                    </div>
                    <span className="font-medium text-sm">{loc.name}</span>
                  </div>
                  <span className="text-xs text-muted italic">{loc.dist}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="reveal" style={{ transitionDelay: '300ms' }}>
            <div className="relative h-[500px] bg-bg-alt overflow-hidden shadow-large group">
              <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" alt="Map" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-6 shadow-large text-center max-w-xs">
                  <MapPin className="w-10 h-10 text-accent mx-auto mb-4" />
                  <h4 className="text-xl mb-2">Visit Our Experience Center</h4>
                  <p className="text-xs text-muted mb-4">123 Luxury Way, Beverly Hills, CA 90210</p>
                  <button className="text-accent text-[10px] font-bold tracking-widest border-b border-accent">GET DIRECTIONS</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const Testimonials = () => (
    <section className="section-padding bg-bg-alt">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="text-accent tracking-widest text-xs font-bold uppercase">Client Stories</span>
          <h2 className="text-4xl md:text-5xl mt-2">What Our Residents Say</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Robert Wilson", role: "CEO, Tech Corp", text: "The attention to detail in every corner of my new home is simply astounding. LuxeEstate didn't just sell me a house; they provided a lifestyle upgrade." },
            { name: "Sarah Jenkins", role: "Interior Designer", text: "As a designer, I'm very picky about architecture. The Golden Crest is a masterpiece of modern design. The flow of space and light is perfect." },
            { name: "Michael Chen", role: "Investor", text: "I've invested in several properties with LuxeEstate. Their projects consistently deliver high appreciation and attract premium tenants." }
          ].map((t, i) => (
            <div key={i} className="card reveal" style={{ transitionDelay: `${i * 200}ms` }}>
              <div className="flex text-accent mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <MessageSquare className="w-10 h-10 text-accent/10 absolute top-6 right-6" />
              <p className="text-muted italic mb-8 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-accent/20 rounded-full mr-4 flex items-center justify-center font-bold text-accent">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-bold text-sm">{t.name}</div>
                  <div className="text-[10px] text-muted uppercase tracking-widest">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const Partners = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 reveal">
          <span className="text-muted tracking-widest text-[10px] font-bold uppercase">Our Trusted Banking Partners</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {["Goldman Sachs", "JP Morgan", "HSBC", "Citibank", "Barclays", "Standard Chartered"].map((bank, i) => (
            <div key={i} className="flex flex-col items-center justify-center p-6 border border-dark/5 hover:bg-bg-light transition-all duration-300 reveal group" style={{ transitionDelay: `${i * 100}ms` }}>
              <Landmark className="w-8 h-8 text-dark/20 group-hover:text-accent transition-colors mb-2" />
              <span className="text-[10px] font-bold tracking-widest text-dark/40 group-hover:text-dark uppercase transition-colors">{bank}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const ContactSection = () => (
    <section className="section-padding bg-bg-light" id="contact-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="reveal">
            <span className="text-accent tracking-widest text-xs font-bold uppercase">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl mt-2 mb-8">Let's Discuss Your Future Home</h2>
            <p className="text-muted mb-10">Have questions about our projects or want to schedule a private viewing? Fill out the form and our luxury consultant will get back to you within 24 hours.</p>
            
            <div className="space-y-6">
              {[
                { icon: <Phone size={20} />, title: "Call Us", info: "+1 (555) 123-4567" },
                { icon: <MessageSquare size={20} />, title: "Email Us", info: "concierge@luxeestate.com" },
                { icon: <MapPin size={20} />, title: "Visit Us", info: "123 Luxury Way, Beverly Hills, CA" }
              ].map((item, i) => (
                <div key={i} className="flex items-start p-6 bg-white shadow-soft">
                  <div className="w-12 h-12 bg-accent/10 text-accent flex items-center justify-center mr-6 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1 uppercase tracking-widest">{item.title}</h4>
                    <p className="text-muted text-sm">{item.info}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="reveal" style={{ transitionDelay: '300ms' }}>
            <form className="bg-white p-10 shadow-large">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase text-muted">Full Name</label>
                  <input type="text" className="w-full border-b border-dark/10 py-3 focus:border-accent outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest uppercase text-muted">Phone Number</label>
                  <input type="tel" className="w-full border-b border-dark/10 py-3 focus:border-accent outline-none transition-colors" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
              <div className="space-y-2 mb-6">
                <label className="text-[10px] font-bold tracking-widest uppercase text-muted">Email Address</label>
                <input type="email" className="w-full border-b border-dark/10 py-3 focus:border-accent outline-none transition-colors" placeholder="john@example.com" />
              </div>
              <div className="space-y-2 mb-6">
                <label className="text-[10px] font-bold tracking-widest uppercase text-muted">Interested In</label>
                <select className="w-full border-b border-dark/10 py-3 focus:border-accent outline-none transition-colors bg-transparent">
                  <option>The Golden Crest</option>
                  <option>Azure Bay Villa</option>
                  <option>Skyline Penthouse</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div className="space-y-2 mb-10">
                <label className="text-[10px] font-bold tracking-widest uppercase text-muted">Your Message</label>
                <textarea className="w-full border-b border-dark/10 py-3 focus:border-accent outline-none transition-colors h-32 resize-none" placeholder="Tell us about your requirements..."></textarea>
              </div>
              <button type="button" className="btn-primary w-full">SEND MESSAGE</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );

  const ProjectDetailPage = () => {
    const project = selectedProject || PROJECTS[0];
    const [activeImg, setActiveImg] = useState(0);
    
    return (
      <div className="pt-24 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <button onClick={() => showPage('projects')} className="flex items-center text-accent text-xs font-bold tracking-widest mb-10 hover:-translate-x-2 transition-transform">
            <ChevronLeft size={16} className="mr-2" /> BACK TO PROJECTS
          </button>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Gallery */}
            <div className="space-y-6">
              <div className="relative h-[500px] overflow-hidden group">
                <img src={project.image} className="w-full h-full object-cover" alt={project.title} referrerPolicy="no-referrer" />
                <div className="absolute top-6 left-6 bg-accent text-white text-xs font-bold tracking-widest px-4 py-2 uppercase">
                  {project.badge}
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[project.image, ...Array(3).fill("https://images.unsplash.com/photo-1600607687940-4e524cb35a36?auto=format&fit=crop&q=80&w=600")].map((img, i) => (
                  <div key={i} className={`h-24 cursor-pointer overflow-hidden border-2 transition-all ${activeImg === i ? 'border-accent' : 'border-transparent'}`} onClick={() => setActiveImg(i)}>
                    <img src={img} className="w-full h-full object-cover" alt="Gallery" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>
            
            {/* Right: Details */}
            <div>
              <div className="flex items-center text-accent mb-4">
                <MapPin size={16} className="mr-2" />
                <span className="text-xs tracking-widest uppercase font-bold">{project.location}</span>
              </div>
              <h1 className="text-5xl md:text-6xl mb-6">{project.title}</h1>
              
              <div className="bg-bg-light p-8 mb-10 flex justify-between items-center">
                <div>
                  <div className="text-[10px] tracking-widest uppercase text-muted mb-1">Starting From</div>
                  <div className="text-3xl font-serif text-accent">{project.price}</div>
                </div>
                <button className="btn-primary">ENQUIRE NOW</button>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                {[
                  { icon: <Building2 />, label: "Type", value: "Luxury Villa" },
                  { icon: <Ruler />, label: "Area", value: project.features[2] },
                  { icon: <Users2 />, label: "Bedrooms", value: project.features[0] },
                  { icon: <CheckCircle2 />, label: "Status", value: "Ready to Move" }
                ].map((spec, i) => (
                  <div key={i} className="text-center p-4 border border-dark/5">
                    <div className="text-accent flex justify-center mb-2">{spec.icon}</div>
                    <div className="text-[8px] tracking-widest uppercase text-muted mb-1">{spec.label}</div>
                    <div className="text-xs font-bold">{spec.value}</div>
                  </div>
                ))}
              </div>
              
              <div className="mb-10">
                <h3 className="text-2xl mb-4">Description</h3>
                <p className="text-muted leading-relaxed">{project.description}</p>
              </div>
              
              <div className="mb-10">
                <h3 className="text-2xl mb-6">Amenities</h3>
                <div className="grid grid-cols-2 gap-4">
                  {project.amenities.map((item: string, i: number) => (
                    <div key={i} className="flex items-center text-sm">
                      <CheckCircle2 size={16} className="text-accent mr-3" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl mb-6">Nearby Locations</h3>
                <table className="w-full text-sm">
                  <tbody>
                    {project.nearby.map((n: any, i: number) => (
                      <tr key={i} className="border-b border-dark/5">
                        <td className="py-3 font-medium">{n.place}</td>
                        <td className="py-3 text-right text-muted italic">{n.distance}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const Footer = () => (
    <footer className="bg-dark text-white pt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div>
          <div className="flex items-center mb-8">
            <Building2 className="w-8 h-8 mr-2 text-accent" />
            <span className="text-2xl font-serif font-bold tracking-tighter">LUXE<span className="text-accent">ESTATE</span></span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed mb-8">
            Crafting architectural masterpieces that define the future of luxury living. Our commitment to excellence and innovation is reflected in every project we deliver.
          </p>
          <div className="flex space-x-4">
            {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-serif mb-8 text-accent">Quick Links</h4>
          <ul className="space-y-4 text-sm text-white/60">
            {['Home', 'About Us', 'Our Projects', 'Latest Blogs', 'Contact Us', 'Privacy Policy'].map(link => (
              <li key={link}><a href="#" className="hover:text-accent transition-colors">{link}</a></li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-serif mb-8 text-accent">Our Projects</h4>
          <ul className="space-y-4 text-sm text-white/60">
            {PROJECTS.map(p => (
              <li key={p.id}><a href="#" className="hover:text-accent transition-colors">{p.title}</a></li>
            ))}
            <li><a href="#" className="hover:text-accent transition-colors">View All Projects</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-serif mb-8 text-accent">Contact Info</h4>
          <ul className="space-y-6 text-sm text-white/60">
            <li className="flex items-start">
              <MapPin size={18} className="text-accent mr-4 shrink-0" />
              <span>123 Luxury Way, Beverly Hills, CA 90210, United States</span>
            </li>
            <li className="flex items-center">
              <Phone size={18} className="text-accent mr-4 shrink-0" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center">
              <MessageSquare size={18} className="text-accent mr-4 shrink-0" />
              <span>concierge@luxeestate.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-white/5 py-8 text-center text-[10px] tracking-[0.2em] text-white/20 uppercase">
        © 2026 LuxeEstate Premium Real Estate. All Rights Reserved. Designed for Excellence.
      </div>
    </footer>
  );

  return (
    <div className="relative">
      <Navbar />
      
      <main>
        {activePage === 'home' && (
          <>
            <Hero />
            <Marquee />
            <OffersCarousel />
            <ProjectsSection />
            <WhyChooseUs />
            <StatsSection />
            <LocationSection />
            <Testimonials />
            <Partners />
            <ContactSection />
          </>
        )}
        
        {activePage === 'about' && (
          <div className="pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-6">
              <h1 className="text-6xl mb-8">About LuxeEstate</h1>
              <p className="text-xl text-muted max-w-3xl mb-12">We are more than just developers; we are creators of legacy. With over two decades of experience, we have shaped the luxury real estate landscape with our commitment to quality, innovation, and customer satisfaction.</p>
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" className="w-full h-[500px] object-cover mb-20" alt="Office" referrerPolicy="no-referrer" />
              <WhyChooseUs />
              <StatsSection />
            </div>
          </div>
        )}
        
        {activePage === 'projects' && (
          <div className="pt-32 pb-20">
            <ProjectsSection />
          </div>
        )}
        
        {activePage === 'blogs' && (
          <div className="pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-6">
              <h1 className="text-6xl mb-16 text-center">Latest Insights</h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { title: "The Future of Sustainable Luxury", date: "Oct 12, 2025", img: "https://images.unsplash.com/photo-1518005020480-1097cbb9ac09?auto=format&fit=crop&q=80&w=600" },
                  { title: "Investment Trends in High-End Real Estate", date: "Sep 28, 2025", img: "https://images.unsplash.com/photo-1460472178825-e5240623abe5?auto=format&fit=crop&q=80&w=600" },
                  { title: "Interior Design: Minimalism vs Maximalism", date: "Sep 15, 2025", img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=600" }
                ].map((blog, i) => (
                  <div key={i} className="card p-0 overflow-hidden group">
                    <div className="h-64 overflow-hidden">
                      <img src={blog.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={blog.title} referrerPolicy="no-referrer" />
                    </div>
                    <div className="p-8">
                      <div className="text-[10px] text-accent font-bold tracking-widest uppercase mb-2">{blog.date}</div>
                      <h3 className="text-xl mb-4">{blog.title}</h3>
                      <button className="text-dark text-xs font-bold tracking-widest flex items-center hover:text-accent transition-colors">
                        READ MORE <ArrowRight size={14} className="ml-2" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {activePage === 'contact' && (
          <div className="pt-32 pb-20">
            <ContactSection />
          </div>
        )}
        
        {activePage === 'project-detail' && <ProjectDetailPage />}
      </main>
      
      <Footer />
      
      {/* WhatsApp Floating Button */}
      <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="whatsapp-btn">
        <MessageSquare size={30} />
      </a>
      
      {/* Sticky Mobile CTA Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-dark/5 p-4 z-[90] flex gap-4">
        <button className="flex-1 border border-accent text-accent py-3 font-bold text-xs tracking-widest uppercase">CALL NOW</button>
        <button className="flex-1 bg-accent text-white py-3 font-bold text-xs tracking-widest uppercase">ENQUIRE</button>
      </div>
    </div>
  );
}
