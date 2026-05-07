import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import "../styles/hide-badge.css";

// Icons as components
const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const StarIcon = ({ filled = true }: { filled?: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill={filled ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={filled ? 0 : 2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

// Feature icons
const icons = {
  guide: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  horse: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  mountain: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  users: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  smallGroup: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  shield: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  village: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  flora: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
};

// Navigation component
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#tours", label: "Tours" },
    { href: "#gallery", label: "Gallery" },
    { href: "#reviews", label: "Reviews" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF7F2]/95 backdrop-blur-sm shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center">
          <img
            src="./6cbdebe8-bc5f-4ccc-8b81-b4cc9f2ef2a4.png"
            alt="Meteora Horse Riding"
            className={`h-10 md:h-12 w-auto transition-all duration-300 ${isScrolled ? "" : "brightness-0 invert"}`}
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-[#D4A853] ${
                isScrolled ? "text-[#4A3F35]" : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="#tours">
            <Button className="bg-[#D4A853] hover:bg-[#C4983F] text-[#2D2A26] font-medium px-6 btn-shine">
              Book Now
            </Button>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden p-2 ${isScrolled ? "text-[#4A3F35]" : "text-white"}`}
        >
          {isMobileMenuOpen ? <XIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#FAF7F2] border-t border-[#E5DED4] animate-fade-in">
          <div className="px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 text-[#4A3F35] font-medium hover:text-[#D4A853] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href="#tours" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full mt-3 bg-[#D4A853] hover:bg-[#C4983F] text-[#2D2A26] font-medium">
                Book Now
              </Button>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('./Kastraki__Meteora_Sunset_Horseback_Riding.png')" }}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2D2A26]/60 via-[#2D2A26]/40 to-[#2D2A26]/70" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
        <div className="opacity-0 animate-fade-in-up">
          <p className="text-[#E8D4A8] uppercase tracking-[0.3em] text-sm font-medium mb-6">
            Kastraki, Greece
          </p>
        </div>
        
        <h1 className="font-serif text-[clamp(2.5rem,8vw,5.5rem)] font-semibold leading-[1.1] mb-6 opacity-0 animate-fade-in-up animation-delay-100">
          Experience the Magic of<br />
          <span className="text-[#E8D4A8]">Meteora</span> on Horseback
        </h1>
        
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in-up animation-delay-200 font-light">
          Discover the breathtaking natural beauty of the Meteora Mountains through guided trail rides — 
          where ancient rock formations meet serene forest paths.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up animation-delay-300">
          <a href="#tours">
            <Button size="lg" className="bg-[#D4A853] hover:bg-[#C4983F] text-[#2D2A26] font-semibold px-8 py-6 text-lg btn-shine">
              Book Your Adventure
            </Button>
          </a>
          <a href="#tours">
            <Button size="lg" variant="outline" className="border-2 border-white/40 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 hover:border-white/60 font-medium px-8 py-6 text-lg">
              View Tours
            </Button>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
      >
        <ChevronDownIcon />
      </a>
    </section>
  );
};

// About Section
const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 bg-[#FAF7F2]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <div className="relative reveal">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="./Meteora_horse_riding_(2026)_-_All_You_Need_to_Know_BEFORE_You_Go_....png"
                  alt="Young rider on horseback at Meteora"
                  className="rounded-lg shadow-lg w-full h-64 object-cover"
                />
                <img
                  src="./Mystical_Sunset_Horseback_Ride_in_Meteora__1-Hour_Adventure_2026_....png"
                  alt="Guided horse tour through Meteora"
                  className="rounded-lg shadow-lg w-full h-48 object-cover"
                />
              </div>
              <div className="pt-8">
                <img
                  src="./Horse_Riding_Αρχεία_-_Meteora_-_Pyli_Geopark.png"
                  alt="Horse riding with Meteora rocks backdrop"
                  className="rounded-lg shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#D4A853]/20 rounded-lg -z-10" />
          </div>

          {/* Content */}
          <div>
            <div className="reveal">
              <p className="text-[#D4A853] uppercase tracking-[0.2em] text-sm font-medium mb-3">
                About Us
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-[#2D2A26] font-semibold mb-6 leading-tight">
                Where Nature Meets History
              </h2>
              <div className="divider-wave mb-8" />
            </div>

            <div className="reveal space-y-5 text-[#6B6358] leading-relaxed">
              <p>
                Nestled in the picturesque village of <strong className="text-[#4A3F35]">Kastraki</strong>, at the foothills of the 
                imposing Meteora Mountains, our horse farm offers a unique way to connect with nature and history.
              </p>
              <p>
                Our guided trail rides take you through pristine Meteora forests filled with <strong className="text-[#4A3F35]">rare flora and fauna</strong>, 
                offering breathtaking views of the iconic rock formations that have drawn visitors for centuries.
              </p>
              <p>
                Whether you're a complete beginner or an experienced rider, our <strong className="text-[#4A3F35]">well-trained horses</strong> and 
                knowledgeable guides ensure a safe, memorable adventure for all skill levels.
              </p>
            </div>

            {/* Stats */}
            <div className="reveal mt-10 grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="flex justify-center text-[#D4A853] mb-2">
                  <StarIcon />
                </div>
                <div className="text-2xl font-serif font-semibold text-[#2D2A26]">5.0</div>
                <div className="text-sm text-[#8B7355]">Rating</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-serif font-semibold text-[#2D2A26]">335+</div>
                <div className="text-sm text-[#8B7355]">Happy Riders</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-serif font-semibold text-[#2D2A26]">10+</div>
                <div className="text-sm text-[#8B7355]">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Tours Section
const ToursSection = () => {
  const tours = [
    {
      title: "Mystical Sunset Horseback Ride",
      duration: "1.5 hours",
      price: "60",
      difficulty: "All Levels",
      image: "./sunset_tour_main.jpeg",
      rating: "5.0",
      reviews: 34,
      description: "Experience the enchantment of Meteora bathed in the warm hues of the setting sun during this captivating 1-hour horseback tour. Witness the landscape transform as the sky is painted in shades of orange, pink, and gold. Traverse scenic paths that wind through the iconic rock formations. Small group limited to 5 participants. No riding experience required - horses are well-trained and gentle.",
      highlights: [
        "Golden hour photography opportunities",
        "Intimate small group (max 5 people)",
        "Stories about Meteora's heritage",
        "Breathtaking sunset views",
      ],
      featured: true,
      bookingUrl: "https://www.getyourguide.com/el-gr/greece-l169010/kastraki-meteora-sunset-horseback-riding-t532168/?ranking_uuid=83f3ba60-b7d7-4a2f-a718-8028d2042b1f&utm_medium=sharing&utm_campaign=activity_details_desktop&sharing_exp=hem-adp-share-modal-shortlinks-desktop_a",
    },
    {
      title: "Meteora Morning Horse Riding with Monastery Visit",
      duration: "1.5 hours",
      price: "75",
      difficulty: "Beginner Friendly",
      image: "./252c253e-a7fe-404a-94ae-c6a6a4badeb1.jpg",
      rating: "5.0",
      reviews: 27,
      description: "Discover the breathtaking beauty of Meteora in the soft morning light on this enchanting 2-hour horseback tour and stop to see a monastery. Traverse scenic paths through iconic rock formations, with photo stops and guided tour. Limited to 6 participants.",
      highlights: [
        "Photo stops at scenic viewpoints",
        "Visit to Monastery Ypapanti",
        "Small group (max 6 people)",
        "Guided forest tour",
      ],
      featured: false,
      bookingUrl: "https://www.getyourguide.com/el-gr/kastraki-l164316/morning-horseback-tour-in-meteora-with-monastery-ypapanti-t532204/?ranking_uuid=83f3ba60-b7d7-4a2f-a718-8028d2042b1f&utm_medium=sharing&utm_campaign=activity_details_desktop&sharing_exp=hem-adp-share-modal-shortlinks-desktop_a",
    },
    {
      title: "Private Lessons & Custom Trails",
      duration: "Flexible",
      price: "99",
      difficulty: "Customizable",
      image: "./Mystical_Sunset_Horseback_Ride_in_Meteora__1-Hour_Adventure_2026_....png",
      rating: "5.0",
      reviews: 15,
      description: "Personalized riding instruction and custom trail experiences tailored to your skill level and interests. Perfect for families, beginners seeking extra guidance, or experienced riders wanting a unique adventure.",
      highlights: [
        "One-on-one instruction",
        "Tailored experience",
        "Choose your own route",
        "Family packages available",
      ],
      featured: false,
      bookingUrl: null,
    },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="tours" className="py-24 bg-[#F0EBE3] pattern-lines" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="text-[#D4A853] uppercase tracking-[0.2em] text-sm font-medium mb-3">
            Our Experiences
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#2D2A26] font-semibold mb-6">
            Tours & Adventures
          </h2>
          <div className="divider-wave mx-auto mb-6" />
          <p className="text-[#6B6358] max-w-2xl mx-auto">
            Choose from our carefully crafted experiences, each designed to showcase the 
            magnificent beauty of Meteora from a unique perspective.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <Card
              key={tour.title}
              className={`reveal tour-card overflow-hidden bg-white border-0 shadow-lg ${
                tour.featured ? "ring-2 ring-[#D4A853]" : ""
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover"
                />
                {tour.featured && (
                  <div className="absolute top-4 right-4 bg-[#D4A853] text-[#2D2A26] text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <span className="text-white/80 text-sm">{tour.difficulty}</span>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-[#D4A853]">
                    <StarIcon />
                  </div>
                  <span className="font-semibold text-[#2D2A26]">{tour.rating}</span>
                  <span className="text-sm text-[#8B7355]">({tour.reviews} reviews)</span>
                  <span className="text-xs bg-[#4A5D4E] text-white px-2 py-0.5 rounded-full ml-auto">Top Rated</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#2D2A26] mb-2">
                  {tour.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-[#8B7355] mb-3">
                  <span className="flex items-center gap-1">
                    <ClockIcon />
                    {tour.duration}
                  </span>
                </div>
                <div className="bg-gradient-to-r from-[#4A5D4E] to-[#3A4D3E] rounded-lg px-3 py-2 mb-4 text-center">
                  <span className="text-[#E8D4A8] text-[10px] uppercase tracking-wider font-medium">Starts from</span>
                  <span className="font-bold text-xl text-white ml-2">€{tour.price}</span>
                  <span className="text-white/80 text-[10px] uppercase tracking-wide ml-1">/person</span>
                </div>
                <p className="text-sm text-[#6B6358] mb-4 line-clamp-3">{tour.description}</p>
                <ul className="space-y-2 mb-6">
                  {tour.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2 text-sm text-[#6B6358]">
                      <span className="w-1.5 h-1.5 bg-[#D4A853] rounded-full flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                {tour.bookingUrl ? (
                  <a href={tour.bookingUrl} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-[#D4A853] hover:bg-[#C4983F] text-[#2D2A26] font-semibold btn-shine">
                      Book This Tour
                    </Button>
                  </a>
                ) : (
                  <a href="#contact">
                    <Button className="w-full bg-[#8B7355] hover:bg-[#6B5845] text-white">
                      Contact Us
                    </Button>
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Tour Details Section */}
        <div className="mt-20 reveal">
          <div className="text-center mb-12">
            <h3 className="font-serif text-3xl text-[#2D2A26] font-semibold mb-4">
              What to Expect
            </h3>
            <p className="text-[#6B6358] max-w-2xl mx-auto">
              Each tour is designed to give you an unforgettable experience of Meteora's natural beauty and rich history.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Sunset Tour Details */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-[#D4A853]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h4 className="font-serif text-2xl font-semibold text-[#2D2A26]">Sunset Tour Highlights</h4>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#D4A853]/20 text-[#D4A853] flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="font-medium text-[#2D2A26]">Golden Hour Photography</span>
                    <p className="text-sm text-[#6B6358]">Capture stunning photos as the landscape transforms in warm golden light</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#D4A853]/20 text-[#D4A853] flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="font-medium text-[#2D2A26]">Intimate Small Group</span>
                    <p className="text-sm text-[#6B6358]">Maximum 5 participants for a personal, unhurried experience</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#D4A853]/20 text-[#D4A853] flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="font-medium text-[#2D2A26]">Meteora's Heritage Stories</span>
                    <p className="text-sm text-[#6B6358]">Learn about the monastic heritage and geological wonders from your guide</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#D4A853]/20 text-[#D4A853] flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="font-medium text-[#2D2A26]">Breathtaking Sunset Views</span>
                    <p className="text-sm text-[#6B6358]">Witness the sky painted in shades of orange, pink, and gold over ancient rock formations</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#D4A853]/20 text-[#D4A853] flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="font-medium text-[#2D2A26]">Connection with Nature</span>
                    <p className="text-sm text-[#6B6358]">Experience a profound connection with Meteora's unique landscape and history</p>
                  </div>
                </li>
              </ul>
            </div>
            
            {/* Morning Tour Details */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-[#4A5D4E]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-400 to-emerald-500 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h4 className="font-serif text-2xl font-semibold text-[#2D2A26]">Morning Tour Highlights</h4>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#4A5D4E]/20 text-[#4A5D4E] flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="font-medium text-[#2D2A26]">Photo Stops at Scenic Viewpoints</span>
                    <p className="text-sm text-[#6B6358]">Multiple opportunities to capture the stunning Meteora landscape in soft morning light</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#4A5D4E]/20 text-[#4A5D4E] flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="font-medium text-[#2D2A26]">Guided Forest Tour</span>
                    <p className="text-sm text-[#6B6358]">Traverse scenic paths through Meteora's iconic rock formations and forests</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#4A5D4E]/20 text-[#4A5D4E] flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="font-medium text-[#2D2A26]">Visit to Monastery Ypapanti</span>
                    <p className="text-sm text-[#6B6358]">Stop to see one of Meteora's historic monasteries and learn its fascinating history</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#4A5D4E]/20 text-[#4A5D4E] flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="font-medium text-[#2D2A26]">Small Group Atmosphere</span>
                    <p className="text-sm text-[#6B6358]">Limited to 6 participants for a personalized and intimate experience</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#4A5D4E]/20 text-[#4A5D4E] flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="font-medium text-[#2D2A26]">Suitable for All Skill Levels</span>
                    <p className="text-sm text-[#6B6358]">Beginners welcome — no prior riding experience required</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Why Choose Us Section
const WhyChooseUsSection = () => {
  const features = [
    { icon: "guide", title: "Experienced Guides", description: "Local experts who know every trail and story" },
    { icon: "horse", title: "Well-Trained Horses", description: "Gentle, responsive horses for all riders" },
    { icon: "mountain", title: "Breathtaking Views", description: "Unmatched Meteora rock formation vistas" },
    { icon: "users", title: "All Skill Levels", description: "From first-timers to seasoned equestrians" },
    { icon: "smallGroup", title: "Small Group Sizes", description: "Intimate experiences, maximum 6 riders" },
    { icon: "shield", title: "Safety First", description: "Professional equipment and protocols" },
    { icon: "village", title: "Village Routes", description: "Authentic paths through Kastraki" },
    { icon: "flora", title: "Rare Flora & Fauna", description: "Discover unique Meteora ecosystem" },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-[#FAF7F2]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="text-[#D4A853] uppercase tracking-[0.2em] text-sm font-medium mb-3">
            Why Choose Us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#2D2A26] font-semibold mb-6">
            The Meteora Difference
          </h2>
          <div className="divider-wave mx-auto" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="reveal text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#F0EBE3] text-[#8B7355] mb-4">
                {icons[feature.icon as keyof typeof icons]}
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#2D2A26] mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-[#6B6358]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Important Information Section
const ImportantInfoSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-[#F0EBE3]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="text-[#D4A853] uppercase tracking-[0.2em] text-sm font-medium mb-3">
            Before You Book
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#2D2A26] font-semibold mb-6">
            Important Information
          </h2>
          <div className="divider-wave mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* What's Included */}
          <div className="reveal bg-white rounded-2xl p-8 shadow-lg">
            <div className="w-14 h-14 rounded-full bg-[#4A5D4E]/10 flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-[#4A5D4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#2D2A26] mb-4">What's Included</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-[#6B6358]">
                <span className="w-2 h-2 bg-[#D4A853] rounded-full flex-shrink-0"></span>
                Safety helmet provided
              </li>
              <li className="flex items-center gap-3 text-[#6B6358]">
                <span className="w-2 h-2 bg-[#D4A853] rounded-full flex-shrink-0"></span>
                Bottled water
              </li>
              <li className="flex items-center gap-3 text-[#6B6358]">
                <span className="w-2 h-2 bg-[#D4A853] rounded-full flex-shrink-0"></span>
                Professional guide
              </li>
              <li className="flex items-center gap-3 text-[#6B6358]">
                <span className="w-2 h-2 bg-[#D4A853] rounded-full flex-shrink-0"></span>
                Brief riding instruction
              </li>
            </ul>
          </div>

          {/* What to Bring */}
          <div className="reveal bg-white rounded-2xl p-8 shadow-lg" style={{ transitionDelay: "100ms" }}>
            <div className="w-14 h-14 rounded-full bg-[#D4A853]/10 flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#2D2A26] mb-4">What to Bring</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-[#6B6358]">
                <span className="w-2 h-2 bg-[#D4A853] rounded-full flex-shrink-0"></span>
                Passport or ID
              </li>
              <li className="flex items-center gap-3 text-[#6B6358]">
                <span className="w-2 h-2 bg-[#D4A853] rounded-full flex-shrink-0"></span>
                Comfortable clothing
              </li>
              <li className="flex items-center gap-3 text-[#6B6358]">
                <span className="w-2 h-2 bg-[#D4A853] rounded-full flex-shrink-0"></span>
                Closed-toe shoes (hiking shoes recommended)
              </li>
              <li className="flex items-center gap-3 text-[#6B6358]">
                <span className="w-2 h-2 bg-[#D4A853] rounded-full flex-shrink-0"></span>
                Camera for photos
              </li>
            </ul>
          </div>

          {/* Booking Policies */}
          <div className="reveal bg-white rounded-2xl p-8 shadow-lg" style={{ transitionDelay: "200ms" }}>
            <div className="w-14 h-14 rounded-full bg-[#8B7355]/10 flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-[#8B7355]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#2D2A26] mb-4">Booking Policies</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-[#6B6358]">
                <span className="w-2 h-2 bg-[#4A5D4E] rounded-full flex-shrink-0 mt-2"></span>
                <span><strong className="text-[#4A5D4E]">Free cancellation</strong> up to 24 hours in advance</span>
              </li>
              <li className="flex items-start gap-3 text-[#6B6358]">
                <span className="w-2 h-2 bg-[#4A5D4E] rounded-full flex-shrink-0 mt-2"></span>
                <span><strong className="text-[#4A5D4E]">Reserve now & pay later</strong> option available</span>
              </li>
              <li className="flex items-start gap-3 text-[#6B6358]">
                <span className="w-2 h-2 bg-[#4A5D4E] rounded-full flex-shrink-0 mt-2"></span>
                <span>Instant confirmation</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Safety & Restrictions Notice */}
        <div className="reveal mt-12 bg-[#2D2A26] rounded-2xl p-8 md:p-10 text-white" style={{ transitionDelay: "300ms" }}>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-serif text-2xl font-semibold mb-6 flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Not Suitable For
              </h3>
              <ul className="space-y-3 text-white/80">
                <li className="flex items-center gap-3">
                  <span className="text-red-400">✕</span>
                  Pregnant women
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-red-400">✕</span>
                  People over 209 lbs (95 kg)
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-red-400">✕</span>
                  People with back problems
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-red-400">✕</span>
                  People with mobility impairments
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold mb-6 flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
                Not Allowed
              </h3>
              <ul className="space-y-3 text-white/80">
                <li className="flex items-center gap-3">
                  <span className="text-red-400">✕</span>
                  Baby strollers
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-red-400">✕</span>
                  Alcohol and drugs
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-red-400">✕</span>
                  Pets
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-red-400">✕</span>
                  Open-toe shoes or sandals
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Play Icon for videos
const PlayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

// Gallery Section with Masonry Layout
const GallerySection = () => {
  const [selectedMedia, setSelectedMedia] = useState<{ src: string; type: 'image' | 'video' } | null>(null);

  // All 24 new photos plus existing ones
  const galleryItems: Array<{ src: string; alt: string; type: 'image' | 'video' }> = [
    // New photos from task 33
    { src: "./7397dd49-85e4-4e52-801d-aecade7cf560.jpg", alt: "Horseback riding adventure in Meteora", type: "image" },
    { src: "./cf9de25b-161c-4121-9753-6c90ec43a37a.jpg", alt: "Riders exploring Meteora trails", type: "image" },
    { src: "./e0a39655-5e16-4217-895b-511701cda2c5.jpg", alt: "Scenic horse riding at Meteora", type: "image" },
    { src: "./8b492f58-e907-4ec6-a98c-47f6beeffd3a.jpg", alt: "Beautiful Meteora landscape on horseback", type: "image" },
    { src: "./ef662ae7-6443-4be8-ac64-a4a3d90f715f.jpg", alt: "Guided horse tour through Meteora", type: "image" },
    { src: "./62163ccd-ef52-4c7e-9385-875f07eec828.jpg", alt: "Meteora rock formations during horse ride", type: "image" },
    { src: "./3611f59a-b22f-4cf9-aa98-0a288c900b0d.jpg", alt: "Happy riders at Meteora", type: "image" },
    { src: "./ebd0c3ee-468d-446f-bea8-23263e00f8d6.jpg", alt: "Sunset horse riding experience", type: "image" },
    { src: "./752c7561-53c7-467a-95b8-6e5ef41c4de5.jpg", alt: "Meteora trails on horseback", type: "image" },
    { src: "./9ffa0bac-9919-464f-adbe-37b3e9fe54d4.jpg", alt: "Adventure riding in Meteora", type: "image" },
    { src: "./daa48fb8-b937-42f6-a88c-6a7837e00e67.jpg", alt: "Exploring Meteora nature on horseback", type: "image" },
    { src: "./5c565a82-26f2-4520-a17c-00f55973f42b.jpg", alt: "Meteora horse riding panorama", type: "image" },
    { src: "./5d9ff4d7-7bdc-451c-ad77-2660284f428c.jpg", alt: "Trail riding at Meteora", type: "image" },
    { src: "./d2c2abf5-ccb7-499d-840d-7b3616a8531c.jpg", alt: "Horseback adventure in Meteora landscape", type: "image" },
    { src: "./4b103a8f-a4a1-491a-8a02-3aaec7c3c1d5.jpg", alt: "Riders enjoying Meteora views", type: "image" },
    { src: "./e7a3cf25-bf59-4d4a-b33f-1b3f00c4f148.jpg", alt: "Peaceful horse riding at Meteora", type: "image" },
    { src: "./65a4142f-3868-478e-a7eb-1e4dfecb5ee8.jpg", alt: "Meteora guided horse tour", type: "image" },
    { src: "./ae7da990-81dc-4f9e-bafb-fc77a52dc74e.jpg", alt: "Beautiful moments at Meteora", type: "image" },
    { src: "./4379129e-98e8-439b-adf8-8731571da152.jpg", alt: "Horse riding with stunning views", type: "image" },
    { src: "./edee0fb1-ee83-462d-9741-b525e6afc451.jpg", alt: "Exploring Meteora forests on horseback", type: "image" },
    { src: "./cbee3c9f-06b6-46ed-a5cf-219b665dd0ec.jpg", alt: "Meteora adventure riding", type: "image" },
    { src: "./d493b137-b443-4468-b8ae-047540f6990d.jpg", alt: "Horse tour through Meteora", type: "image" },
    { src: "./d4a3b542-b140-49f6-9bf6-972205e237bd.jpg", alt: "Scenic Meteora horse experience", type: "image" },
    { src: "./f6406835-796c-405d-ad8d-8a0bd912d17a.jpg", alt: "Unforgettable Meteora horse riding", type: "image" },
    // Videos
    { src: "./5f699f10-efff-42dd-874e-3a1a67fbbc35.mp4", alt: "Meteora horse riding video experience", type: "video" },
    { src: "./eb8dcb45-c6dd-4b39-9ceb-2b81d2c6aecb.mp4", alt: "Scenic trail video at Meteora", type: "video" },
    // Existing gallery images
    { src: "./e8393816-7505-4a37-a5a6-9ebffdc1503f.jpg", alt: "Romantic couple on horseback during Meteora sunset", type: "image" },
    { src: "./c9d5fedf-7c32-4010-8fdb-9d8b3d780259.jpg", alt: "Professional guides with guests at Meteora", type: "image" },
    { src: "./bd754912-e8e1-4cee-bc31-c44ceabc3b8a.jpeg", alt: "Smiling woman on white horse with rock formations", type: "image" },
    { src: "./c5d64194-5589-41c2-bc4e-63adfe7f9c01.jpg", alt: "Rider with dramatic sky and Meteora landscape", type: "image" },
    { src: "./25052626-ea08-4b94-9b8a-2f75ee18e022.jpg", alt: "Happy rider with autumn colors at Meteora", type: "image" },
    { src: "./9046711b-db2f-48e2-a3de-34c552e9248a.jpg", alt: "Tender moment between girl and horse", type: "image" },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" className="py-24 bg-[#2D2A26]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="text-[#D4A853] uppercase tracking-[0.2em] text-sm font-medium mb-3">
            Gallery
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-white font-semibold mb-6">
            Moments from the Trail
          </h2>
          <div className="divider-wave mx-auto mb-6" />
          <p className="text-white/70 max-w-xl mx-auto">
            Authentic photos and videos from our tours showcasing the breathtaking beauty of Meteora on horseback.
          </p>
        </div>

        {/* CSS Masonry Grid */}
        <div className="reveal columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 [column-fill:_balance]">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="mb-4 break-inside-avoid rounded-xl overflow-hidden cursor-pointer group relative"
              onClick={() => setSelectedMedia({ src: item.src, type: item.type })}
            >
              {item.type === 'video' ? (
                <div className="relative">
                  <video
                    src={item.src}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    muted
                    playsInline
                    preload="metadata"
                  />
                  {/* Video play overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-all duration-300">
                    <div className="w-20 h-20 rounded-full bg-[#D4A853]/90 flex items-center justify-center text-[#2D2A26] group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <PlayIcon />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs bg-[#D4A853] text-[#2D2A26] px-2 py-1 rounded-full font-medium flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      Video
                    </span>
                  </div>
                </div>
              ) : (
                <>
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm mx-auto">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox for Images and Videos */}
      <Dialog open={!!selectedMedia} onOpenChange={() => setSelectedMedia(null)}>
        <DialogContent className="max-w-5xl bg-transparent border-0 p-0 shadow-none">
          <DialogClose className="absolute -top-12 right-0 md:top-4 md:-right-12 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors">
            <XIcon />
          </DialogClose>
          {selectedMedia && selectedMedia.type === 'video' ? (
            <video
              src={selectedMedia.src}
              className="w-full h-auto rounded-lg max-h-[80vh]"
              controls
              autoPlay
              playsInline
            />
          ) : selectedMedia && (
            <img
              src={selectedMedia.src}
              alt="Gallery preview"
              className="w-full h-auto rounded-lg max-h-[85vh] object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "Amazing views and amazing experience! Would definitely recommend!!!",
      author: "Lauren",
      location: "Canada",
      date: "November 2024",
      rating: 5,
      verified: true,
    },
    {
      quote: "This was one of the most beautiful experiences of my trip to Meteora. Riding through the peaceful trails, surrounded by the stunning rock formations and golden evening light, felt almost unreal. Both guides were incredibly warm, patient, and attentive.",
      author: "Dona",
      location: "Croatia",
      date: "October 2024",
      rating: 5,
      verified: true,
    },
    {
      quote: "Absolutely amazing! Odysseus and Lefteris are informative, friendly, curious about the clients. The local history conversations were appreciated. Icarus and Gregor (the horses) were great!",
      author: "Gil",
      location: "New Zealand",
      date: "September 2024",
      rating: 5,
      verified: true,
    },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="reviews" className="py-24 bg-[#F0EBE3]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="text-[#D4A853] uppercase tracking-[0.2em] text-sm font-medium mb-3">
            Reviews
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#2D2A26] font-semibold mb-6">
            What Our Riders Say
          </h2>
          <div className="divider-wave mx-auto mb-6" />
          <div className="flex items-center justify-center gap-2">
            <div className="flex text-[#D4A853]">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <span className="font-serif text-xl font-semibold text-[#2D2A26]">5.0</span>
            <span className="text-[#6B6358]">based on 335+ reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="reveal testimonial-card bg-white border-0 shadow-lg p-8"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex text-[#D4A853]">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                {testimonial.verified && (
                  <span className="text-xs bg-[#4A5D4E]/10 text-[#4A5D4E] px-2 py-1 rounded-full flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Verified
                  </span>
                )}
              </div>
              <p className="text-[#4A3F35] leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-[#E5DED4] pt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A853] to-[#8B7355] flex items-center justify-center text-white font-semibold">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-[#2D2A26]">{testimonial.author}</p>
                  <p className="text-sm text-[#8B7355]">
                    {testimonial.location} · {testimonial.date}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

// Plan Your Visit Section
const PlanVisitSection = () => {
  const info = [
    {
      icon: <MapPinIcon />,
      title: "Location",
      content: "Kastraki 422 00, Greece",
      subtitle: "At the foothills of Meteora",
    },
    {
      icon: <PhoneIcon />,
      title: "Contact",
      content: "+30 694 981 7245",
      subtitle: "Call or WhatsApp",
    },
    {
      icon: <ClockIcon />,
      title: "Opening Hours",
      content: "11 AM - Sunset",
      subtitle: "Daily, weather permitting",
    },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="py-24 bg-[#FAF7F2]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="text-[#D4A853] uppercase tracking-[0.2em] text-sm font-medium mb-3">
            Plan Your Visit
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#2D2A26] font-semibold mb-6">
            Getting Here
          </h2>
          <div className="divider-wave mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info Cards */}
          <div className="space-y-6 reveal">
            {info.map((item, index) => (
              <div
                key={item.title}
                className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#D4A853]/20 text-[#D4A853] flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#2D2A26] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[#4A3F35] font-medium">{item.content}</p>
                  <p className="text-sm text-[#8B7355]">{item.subtitle}</p>
                </div>
              </div>
            ))}

            {/* Additional Info */}
            <div className="p-6 bg-[#4A5D4E] text-white rounded-xl">
              <h3 className="font-serif text-xl font-semibold mb-4">Before You Arrive</h3>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A853] mt-1">✓</span>
                  <span><strong>Best Time:</strong> Spring (April-May) and Fall (September-October) for perfect weather</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A853] mt-1">✓</span>
                  <span><strong>What to Wear:</strong> Comfortable clothing and closed-toe shoes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4A853] mt-1">✓</span>
                  <span><strong>Booking:</strong> Advance reservation recommended, especially during peak season</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Map */}
          <div className="reveal space-y-4">
            <div className="map-container h-[450px] bg-[#E5DED4] rounded-xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3071.5!2d21.60588264465332!3d39.73179626464844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMeteora%20Horse%20Riding!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Meteora Horse Riding Location"
              />
            </div>
            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=39.73179626464844,21.60588264465332"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 px-6 bg-[#D4A853] hover:bg-[#C4983F] text-[#2D2A26] font-semibold rounded-xl transition-colors shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Get Directions to Meteora Horse Riding
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// FAQ Section
const FAQSection = () => {
  const faqs = [
    {
      question: "Do I need horse riding experience?",
      answer: "No prior experience is required! Our tours are suitable for all skill levels, from complete beginners to experienced riders. Our horses are well-trained and gentle, and our guides provide brief riding instruction before each tour to ensure everyone feels comfortable and confident."
    },
    {
      question: "What is the weight limit?",
      answer: "For the safety of both riders and horses, we have a maximum weight limit of 95 kg (209 lbs). This ensures a comfortable experience for everyone and the wellbeing of our horses."
    },
    {
      question: "What should I wear?",
      answer: "We recommend wearing comfortable clothing and long pants to prevent chafing. Closed-toe shoes are required for safety — hiking shoes or sturdy sneakers work best. Avoid loose scarves or dangling accessories that could get caught. In summer, bring sunscreen and a hat; in cooler months, layer up."
    },
    {
      question: "How long are the tours?",
      answer: "Our Mystical Sunset Horseback Ride is 1.5 hours, allowing you to experience the magical golden hour over Meteora. The Morning Horse Riding with Monastery Visit is also 1.5 hours and includes a stop at Monastery Ypapanti. Private lessons and custom trails can be arranged for flexible durations."
    },
    {
      question: "Is it safe for children?",
      answer: "Yes! Children aged 6 years and older are welcome with parental supervision. Our gentle, well-trained horses and experienced guides ensure a safe environment for young riders. We also have smaller, calmer horses specifically suited for children."
    },
    {
      question: "What happens if it rains?",
      answer: "Safety is our priority. In case of severe weather, tours may be rescheduled. We offer full refunds or free rebooking if we need to cancel due to weather conditions. Light rain typically doesn't affect our tours, but we'll contact you in advance if conditions are concerning."
    },
    {
      question: "Do you provide helmets?",
      answer: "Yes, safety helmets are included for all riders at no additional cost. We have various sizes available to ensure a proper fit. Wearing a helmet is mandatory during all our tours."
    },
    {
      question: "Can I book for a group?",
      answer: "Absolutely! Private group tours are available for up to 6 people. This is perfect for families, friends, or special occasions. For larger groups, we can arrange multiple guides and customize the experience. Contact us directly for group bookings and special arrangements."
    },
    {
      question: "What languages do guides speak?",
      answer: "Our guides are fluent in both English and Greek. They're knowledgeable about Meteora's history, geology, and local legends, making your ride both educational and entertaining."
    },
    {
      question: "How do I get there?",
      answer: "We're located in Kastraki (422 00), at the base of the Meteora rock formations. From Kalambaka, it's a short 5-minute taxi ride or 15-minute walk. Free parking is available if you're driving. We can provide detailed directions when you book, and Google Maps will guide you directly to us."
    },
    {
      question: "Can I take photos during the ride?",
      answer: "Yes! We encourage you to capture these memorable moments. Our guides are happy to take photos for you at scenic viewpoints. We recommend a phone with a strap or a compact camera. For the Sunset tour, you'll have amazing golden hour photography opportunities."
    },
    {
      question: "What is the cancellation policy?",
      answer: "We offer free cancellation up to 24 hours before your scheduled tour. You can also use our 'Reserve now & pay later' option to secure your spot with flexibility. If you need to cancel within 24 hours, please contact us and we'll try to accommodate rebooking where possible."
    },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq" className="py-24 bg-[#FAF7F2]" ref={sectionRef}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="text-[#D4A853] uppercase tracking-[0.2em] text-sm font-medium mb-3">
            Got Questions?
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#2D2A26] font-semibold mb-6">
            Frequently Asked Questions
          </h2>
          <div className="divider-wave mx-auto mb-6" />
          <p className="text-[#6B6358] max-w-2xl mx-auto">
            Everything you need to know before your Meteora horseback riding adventure.
          </p>
        </div>

        <div className="reveal">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-xl border-0 shadow-sm overflow-hidden px-0"
              >
                <AccordionTrigger className="px-6 py-5 text-left hover:no-underline hover:bg-[#F5F0E8] transition-colors [&[data-state=open]]:bg-[#F5F0E8]">
                  <span className="font-serif text-lg font-semibold text-[#2D2A26] pr-4">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-2 text-[#6B6358] leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Still Have Questions CTA */}
        <div className="reveal mt-12 text-center p-8 bg-gradient-to-br from-[#4A5D4E] to-[#3A4D3E] rounded-2xl">
          <h3 className="font-serif text-2xl text-white font-semibold mb-3">
            Still have questions?
          </h3>
          <p className="text-white/80 mb-6">
            We're here to help! Contact us directly and we'll be happy to assist.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+306949817245">
              <Button variant="outline" className="border-2 border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50 font-medium px-6">
                <PhoneIcon />
                <span className="ml-2">Call Us</span>
              </Button>
            </a>
            <a href="#tours">
              <Button className="bg-[#D4A853] hover:bg-[#C4983F] text-[#2D2A26] font-semibold px-6 btn-shine">
                Book Your Adventure
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// JSON-LD Structured Data Component
const StructuredData = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Meteora Horse Riding",
    "url": "https://meteorahorseriding.com",
    "logo": "https://meteorahorseriding.com/6cbdebe8-bc5f-4ccc-8b81-b4cc9f2ef2a4.png",
    "description": "Experience the magic of Meteora on horseback. Guided horse riding tours through the stunning landscapes of Meteora, Greece.",
    "telephone": "+30 694 981 7245",
    "email": "info@meteorahorseriding.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Kastraki",
      "addressLocality": "Kastraki",
      "postalCode": "422 00",
      "addressCountry": "GR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 39.73179626464844,
      "longitude": 21.60588264465332
    },
    "sameAs": [
      "https://www.instagram.com/meteorahorseriding",
      "https://www.facebook.com/meteorahorseriding"
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://meteorahorseriding.com/#localbusiness",
    "name": "Meteora Horse Riding",
    "image": "https://meteorahorseriding.com/6cbdebe8-bc5f-4ccc-8b81-b4cc9f2ef2a4.png",
    "description": "Guided horseback riding tours through the breathtaking Meteora landscape in Kastraki, Greece. Sunset and morning tours available for all skill levels.",
    "url": "https://meteorahorseriding.com",
    "telephone": "+30 694 981 7245",
    "priceRange": "€60 - €99",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Kastraki",
      "addressLocality": "Kastraki",
      "addressRegion": "Thessaly",
      "postalCode": "422 00",
      "addressCountry": "GR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 39.73179626464844,
      "longitude": 21.60588264465332
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "11:00",
      "closes": "20:00"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "335",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  const touristAttractionSchema = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "name": "Meteora Horse Riding Tours",
    "description": "Discover the UNESCO World Heritage site of Meteora on horseback. Experience ancient rock formations, pristine forests, and traditional Greek village paths through guided trail rides.",
    "url": "https://meteorahorseriding.com",
    "touristType": ["Adventure tourists", "Nature lovers", "Couples", "Families"],
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 39.73179626464844,
      "longitude": 21.60588264465332
    },
    "isAccessibleForFree": false,
    "publicAccess": true
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Do I need horse riding experience?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No prior experience is required! Our tours are suitable for all skill levels, from complete beginners to experienced riders. Our horses are well-trained and gentle, and our guides provide brief riding instruction before each tour."
        }
      },
      {
        "@type": "Question",
        "name": "What is the weight limit?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For the safety of both riders and horses, we have a maximum weight limit of 95 kg (209 lbs)."
        }
      },
      {
        "@type": "Question",
        "name": "What should I wear for horse riding in Meteora?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We recommend wearing comfortable clothing and long pants. Closed-toe shoes are required — hiking shoes or sturdy sneakers work best. Avoid loose scarves or dangling accessories."
        }
      },
      {
        "@type": "Question",
        "name": "How long are the horseback riding tours?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our Mystical Sunset Horseback Ride is 1.5 hours. The Morning Horse Riding with Monastery Visit is also 1.5 hours and includes a stop at Monastery Ypapanti."
        }
      },
      {
        "@type": "Question",
        "name": "Is horse riding safe for children?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! Children aged 6 years and older are welcome with parental supervision. We have smaller, calmer horses specifically suited for children."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide helmets?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, safety helmets are included for all riders at no additional cost. Wearing a helmet is mandatory during all our tours."
        }
      },
      {
        "@type": "Question",
        "name": "What languages do the guides speak?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our guides are fluent in both English and Greek and are knowledgeable about Meteora's history, geology, and local legends."
        }
      },
      {
        "@type": "Question",
        "name": "What is the cancellation policy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer free cancellation up to 24 hours before your scheduled tour. You can also use our 'Reserve now & pay later' option to secure your spot with flexibility."
        }
      },
      {
        "@type": "Question",
        "name": "Can I book a private group tour?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! Private group tours are available for up to 6 people. This is perfect for families, friends, or special occasions. Contact us directly for group bookings."
        }
      },
      {
        "@type": "Question",
        "name": "How do I get to Meteora Horse Riding?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We're located in Kastraki (422 00), at the base of the Meteora rock formations. From Kalambaka, it's a short 5-minute taxi ride or 15-minute walk. Free parking is available."
        }
      },
      {
        "@type": "Question",
        "name": "Can I take photos during the ride?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! We encourage you to capture these memorable moments. Our guides are happy to take photos for you at scenic viewpoints."
        }
      },
      {
        "@type": "Question",
        "name": "What happens if it rains?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In case of severe weather, tours may be rescheduled. We offer full refunds or free rebooking if we need to cancel due to weather conditions."
        }
      }
    ]
  };

  const reviewsSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Meteora Horse Riding Tours",
    "description": "Guided horseback riding tours through Meteora, Greece",
    "brand": {
      "@type": "Brand",
      "name": "Meteora Horse Riding"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "335",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": [
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Lauren"
        },
        "reviewBody": "Amazing views and amazing experience! Would definitely recommend!!!"
      },
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Dona"
        },
        "reviewBody": "This was one of the most beautiful experiences of my trip to Meteora. Riding through the peaceful trails, surrounded by the stunning rock formations and golden evening light, felt almost unreal. Both guides were incredibly warm, patient, and attentive."
      },
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Gil"
        },
        "reviewBody": "Absolutely amazing! Odysseus and Lefteris are informative, friendly, curious about the clients. The local history conversations were appreciated. Icarus and Gregor (the horses) were great!"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(touristAttractionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsSchema) }}
      />
    </>
  );
};

// Footer
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#4A3F35] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <img
              src="./6cbdebe8-bc5f-4ccc-8b81-b4cc9f2ef2a4.png"
              alt="Meteora Horse Riding"
              className="h-14 md:h-16 w-auto brightness-0 invert mb-5"
            />
            <p className="text-white/70 mb-6 max-w-md leading-relaxed">
              Discover Meteora's natural beauty on horseback. An unforgettable journey through 
              ancient rock formations, pristine forests, and traditional Greek village paths.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/meteorahorseriding"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4A853] transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://www.facebook.com/meteorahorseriding"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4A853] transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: "#about", label: "About Us" },
                { href: "#tours", label: "Our Tours" },
                { href: "#gallery", label: "Gallery" },
                { href: "#reviews", label: "Reviews" },
                { href: "#faq", label: "FAQ" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-[#D4A853] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-2">
                <MapPinIcon />
                <span>Kastraki 422 00<br />Meteora, Greece</span>
              </li>
              <li className="flex items-center gap-2">
                <PhoneIcon />
                <a href="tel:+306949817245" className="hover:text-[#D4A853] transition-colors">
                  +30 694 981 7245
                </a>
              </li>
              <li className="flex items-center gap-2">
                <ClockIcon />
                <span>11 AM - Sunset</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © {currentYear} Meteora Horse Riding. All rights reserved.
          </p>
          <p className="text-white/50 text-sm italic">
            "Discover Meteora's Natural Beauty on Horseback"
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main Index Component
function Index() {
  return (
    <div className="min-h-screen">
      <StructuredData />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ToursSection />
      <WhyChooseUsSection />
      <ImportantInfoSection />
      <GallerySection />
      <TestimonialsSection />
      <PlanVisitSection />
      <FAQSection />
      <Footer />
    </div>
  );
}

export default Index;
