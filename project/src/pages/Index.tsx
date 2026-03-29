import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Instagram, 
  Phone, 
  MapPin, 
  Star, 
  Calendar, 
  Send, 
  Heart, 
  Palette, 
  Menu as MenuIcon, 
  X,
  CheckCircle2,
  Clock,
  Sparkles
} from "lucide-react";
import { toast } from "sonner";

const designs = [
  {
    id: 1,
    name: "Traditional Full Hand",
    price: 45,
    image: "/images/design1.png",
    description: "Classic intricate patterns covering the full hand and wrist."
  },
  {
    id: 2,
    name: "Modern Floral",
    price: 35,
    image: "/images/design2.png",
    description: "Elegant floral motifs with a contemporary touch."
  },
  {
    id: 3,
    name: "Minimalist Chic",
    price: 20,
    image: "/images/design3.png",
    description: "Simple, dainty designs for fingers and back of hand."
  },
  {
    id: 4,
    name: "Royal Bridal",
    price: 60,
    image: "/images/design4.png",
    description: "Ultra-detailed bridal henna extending up to the arms."
  },
  {
    id: 5,
    name: "Mandala Fusion",
    price: 40,
    image: "/images/design5.png",
    description: "Symmetric mandala centerpieces with geometric accents."
  }
];

const testimonials = [
  {
    name: "Sara Ahmed",
    text: "Maryam's work is absolutely stunning. The henna stain was so dark and stayed for weeks! Highly recommended.",
    stars: 5
  },
  {
    name: "Zainab Khan",
    text: "Best henna artist in Hamilton. She's so patient and her designs are so clean and precise.",
    stars: 5
  },
  {
    name: "Fatima Noor",
    text: "I booked Maryam for my graduation and everyone was asking about my henna. Simply beautiful work.",
    stars: 5
  }
];

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your feedback!");
    (e.target as HTMLFormElement).reset();
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      design: formData.get("design"),
      date: formData.get("date"),
      preferences: formData.get("preferences")
    };

    try {
      const response = await fetch("http://localhost:5000/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      
      if (response.ok) {
        toast.success("Appointment request sent! We will contact you shortly.");
        (e.target as HTMLFormElement).reset();
      } else {
        toast.error("Failed to send booking request. Please try again or call us.");
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred. Please try again or call us.");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border transition-smooth">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Palette className="text-primary h-6 w-6" />
            <span className="text-2xl font-bold font-serif tracking-tight text-primary">Maryam Henna</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="hover:text-primary transition-colors font-medium">About</a>
            <a href="#designs" className="hover:text-primary transition-colors font-medium">Designs</a>
            <a href="#reviews" className="hover:text-primary transition-colors font-medium">Reviews</a>
            <a href="#booking" className="hover:text-primary transition-colors font-medium">Book Now</a>
            <a href="#contact" className="hover:text-primary transition-colors font-medium">Contact</a>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-b border-border p-6 flex flex-col gap-4 animate-fade-in">
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#designs" onClick={() => setIsMenuOpen(false)}>Designs</a>
            <a href="#reviews" onClick={() => setIsMenuOpen(false)}>Reviews</a>
            <a href="#booking" onClick={() => setIsMenuOpen(false)}>Book Now</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent z-10" />
          <img 
            src="/images/hero.png" 
            alt="Intricate Henna Design" 
            className="w-full h-full object-cover origin-right scale-105 animate-pulse-slow"
          />
        </div>

        <div className="container mx-auto px-6 relative z-20">
          <div className="max-w-2xl animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-primary text-sm font-bold mb-6">
              <Sparkles className="h-4 w-4" />
              <span>Premium Henna Artistry in Hamilton</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-black leading-tight mb-6">
              The Art of <br />
              <span className="text-primary italic">Soulful</span> Henna
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg">
              Embrace the timeless tradition of henna with bespoke designs tailored to your unique style. From bridal elegance to modern minimalism.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="rounded-full px-8 py-6 text-lg bg-primary hover:bg-primary/90 shadow-soft" asChild>
                <a href="#booking">Make an Appointment</a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-lg border-primary text-primary hover:bg-primary/5" asChild>
                <a href="#designs">Explore Designs</a>
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute right-10 bottom-10 z-20 hidden lg:block">
          <div className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-glow animate-bounce-slow">
            <div className="flex items-center gap-4 mb-2">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-secondary flex items-center justify-center overflow-hidden">
                    <Heart className="h-4 w-4 text-primary fill-primary" />
                  </div>
                ))}
              </div>
              <span className="text-sm font-medium">500+ Happy Clients</span>
            </div>
            <div className="flex items-center gap-1 text-accent">
              {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-accent" />)}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-secondary rounded-3xl -rotate-2 group-hover:rotate-0 transition-transform duration-500" />
              <img 
                src="/images/maryam_at_work.png" 
                alt="Maryam at work" 
                className="relative rounded-2xl shadow-2xl z-10 w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-8 rounded-2xl shadow-xl z-20 hidden sm:block">
                <p className="text-3xl font-serif font-bold italic">8+ Years</p>
                <p className="text-sm opacity-80 uppercase tracking-widest">Experience</p>
              </div>
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Crafting Stories <br />Through Henna</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Welcome to Maryam Henna, where tradition meets contemporary artistry. Based in the heart of Hamilton, I specialize in creating intricate, hand-drawn henna designs that celebrate your special moments.
                </p>
                <p>
                  Every stroke is carefully placed to ensure a deep, long-lasting stain and a design that resonates with your personal preference. Whether it's for a wedding, a festive celebration, or just a treat for yourself, I am dedicated to providing a premium experience.
                </p>
                <div className="grid grid-cols-2 gap-6 pt-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-secondary rounded-lg">
                      <MapPin className="text-primary h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold">Location</h4>
                      <p className="text-sm">19 Whistler St, Hamilton</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-secondary rounded-lg">
                      <CheckCircle2 className="text-primary h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold">Organic</h4>
                      <p className="text-sm">100% Natural Henna</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Designs Section */}
      <section id="designs" className="py-24 bg-background">
        <div className="container mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Signature Designs</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from our curated base designs and customize them to your heart's content.
          </p>
        </div>

        <div className="container mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {designs.map((design) => (
            <Card key={design.id} className="group overflow-hidden border-none shadow-soft hover:shadow-xl transition-smooth">
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={design.image} 
                  alt={design.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-full px-4 py-1 font-bold text-primary shadow-sm">
                  ${design.price}
                </div>
              </div>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">{design.name}</CardTitle>
                <CardDescription className="text-base">{design.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-secondary text-primary text-xs font-bold rounded-full">Adjustable</span>
                  <span className="px-3 py-1 bg-secondary text-primary text-xs font-bold rounded-full">Glitter Option</span>
                  <span className="px-3 py-1 bg-secondary text-primary text-xs font-bold rounded-full">Dark Stain</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-secondary text-primary hover:bg-primary hover:text-white transition-smooth rounded-xl py-6" asChild>
                  <a href="#booking">Select This Design</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-secondary/30 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Client Testimonials</h2>
            <div className="flex justify-center gap-1 text-accent mb-4">
              {[1,2,3,4,5].map(i => <Star key={i} className="h-6 w-6 fill-accent" />)}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-soft relative italic">
                <div className="absolute -top-4 -left-4 bg-primary text-white p-2 rounded-full">
                  <Heart className="h-4 w-4 fill-white" />
                </div>
                <p className="mb-6 text-muted-foreground">"{t.text}"</p>
                <p className="font-bold text-primary">— {t.name}</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10 shadow-xl border border-border">
            <h3 className="text-2xl font-serif font-bold mb-6 text-center">Share Your Experience</h3>
            <form className="space-y-4" onSubmit={handleSubmitFeedback}>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input placeholder="Your Name" required className="rounded-xl border-border focus:ring-primary" />
                <div className="flex items-center gap-2 px-4 border border-border rounded-xl">
                  <span className="text-sm text-muted-foreground whitespace-nowrap">Rating:</span>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 text-accent hover:fill-accent cursor-pointer" />)}
                  </div>
                </div>
              </div>
              <Textarea placeholder="How was your henna session?" className="min-h-[120px] rounded-xl border-border focus:ring-primary" required />
              <Button type="submit" className="w-full py-6 rounded-xl bg-primary hover:bg-primary/90 text-lg group">
                Submit Feedback
                <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-24 bg-white relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -ml-48 -mb-48" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight text-primary">Ready to <br />Transform?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Book your session today. Each appointment is a personalized experience where we discuss your preferences, design complexity, and ensure you leave with art you love.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-lg">
                  <Clock className="text-primary h-6 w-6" />
                  <span>Appointments available weekdays & weekends</span>
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <CreditCard className="text-primary h-6 w-6" />
                  <span>Prices vary between $20 - $60</span>
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <Sparkles className="text-primary h-6 w-6" />
                  <span>Customize any design on the spot</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl border border-border">
              <form className="space-y-6" onSubmit={handleBooking}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Full Name</label>
                    <Input id="name" name="name" placeholder="Enter your name" required className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Email Address</label>
                    <Input id="email" name="email" type="email" placeholder="email@example.com" required className="rounded-xl" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Phone Number</label>
                    <Input id="phone" name="phone" placeholder="+1 (905) 000-0000" type="tel" required className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Preferred Design</label>
                    <select id="design" name="design" className="w-full p-2 border border-border rounded-xl bg-white text-black focus:ring-2 focus:ring-primary outline-none">
                      {designs.map(d => <option key={d.id} value={d.name}>{d.name} (${d.price})</option>)}
                      <option value="custom">Custom Design (Contact for Quote)</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Preferred Date</label>
                    <Input id="date" name="date" type="date" required className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Special Preferences</label>
                    <Textarea id="preferences" name="preferences" placeholder="Glitter, specific colors, etc." className="rounded-xl" />
                  </div>
                </div>

                <Button type="submit" className="w-full py-8 rounded-2xl bg-primary hover:bg-primary/90 text-xl shadow-soft">
                  Request Appointment
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-primary text-white pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Palette className="h-8 w-8 text-accent" />
                <span className="text-3xl font-serif font-bold tracking-tight">Maryam Henna</span>
              </div>
              <p className="text-primary-foreground/80 leading-relaxed text-lg italic">
                "Where every design is a whisper of tradition and every stain is a memory of beauty."
              </p>
            </div>

            <div className="space-y-8">
              <h4 className="text-xl font-bold font-serif border-b border-white/20 pb-2">Connect With Us</h4>
              <div className="space-y-6">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="p-3 bg-white/10 rounded-full group-hover:bg-accent group-hover:text-primary transition-smooth">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm opacity-60 uppercase font-black">Location</p>
                    <p className="font-medium">19 Whistler St, Hamilton ON L0R 1P0</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="p-3 bg-white/10 rounded-full group-hover:bg-accent group-hover:text-primary transition-smooth">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm opacity-60 uppercase font-black">Call / WhatsApp</p>
                    <p className="font-medium">+1 (905) 920-4479</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h4 className="text-xl font-bold font-serif border-b border-white/20 pb-2">Follow The Journey</h4>
              <div className="flex gap-4">
                <a href="#" className="p-4 bg-white/10 rounded-2xl hover:bg-accent hover:text-primary transition-smooth shadow-lg">
                  <Instagram className="h-8 w-8" />
                </a>
                <div className="p-4 bg-white/10 rounded-2xl hover:bg-accent hover:text-primary transition-smooth shadow-lg cursor-pointer">
                  <Phone className="h-8 w-8" />
                </div>
              </div>
              <p className="text-sm opacity-60">
                Follow us for daily design updates and behind-the-scenes magic.
              </p>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-60 uppercase tracking-widest font-bold">
            <p>© 2024 Maryam Henna. All Art Reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Simple CreditCard mock since I missed the import
const CreditCard = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
  </svg>
);

export default Index;
