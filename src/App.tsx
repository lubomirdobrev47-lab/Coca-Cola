import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Search, ShoppingCart, Menu, X, ArrowRight, Play, Instagram, Twitter, Youtube, Facebook, Sparkles, Recycle, MapPin, ChevronRight } from 'lucide-react';
import { cn } from './lib/utils';
import { GoogleGenAI } from "@google/genai";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed w-full z-50 transition-all duration-500 px-6 py-4 flex justify-between items-center",
      isScrolled ? "bg-coke-onyx/90 backdrop-blur-md py-3 border-b border-white/5" : "bg-transparent"
    )}>
      <div className="hidden md:flex space-x-8 text-sm font-semibold tracking-wide">
        {['Products', 'Campaigns', 'Stories', 'Sustainability'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-coke-red transition-colors duration-300">
            {item}
          </a>
        ))}
      </div>
      
      <div className="text-2xl md:text-3xl font-black tracking-tighter cursor-pointer flex items-center">
        COCA-COLA<span className="text-coke-red">.</span>
      </div>

      <div className="flex items-center space-x-4 md:space-x-6">
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Search size={20} />
        </button>
        <div className="relative p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer">
          <ShoppingCart size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-coke-red rounded-full" />
        </div>
        <button className="hidden md:block bg-coke-red hover:bg-red-700 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(244,0,9,0.3)]">
          Shop Exclusives
        </button>
        <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-coke-onyx border-b border-white/10 p-6 flex flex-col space-y-4 md:hidden"
        >
          {['Products', 'Campaigns', 'Stories', 'Sustainability'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-xl font-bold" onClick={() => setMobileMenuOpen(false)}>
              {item}
            </a>
          ))}
          <button className="bg-coke-red text-white py-4 rounded-full font-bold">Shop Exclusives</button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover scale-110"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-pouring-soda-into-a-glass-with-ice-42452-large.mp4" type="video/mp4" />
        </video>
      </motion.div>

      <motion.div 
        style={{ opacity }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-20 text-center px-4 flex flex-col items-center"
      >
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-coke-red font-bold tracking-[0.3em] uppercase text-xs md:text-sm mb-6 block"
        >
          Real Magic is Here
        </motion.span>
        <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.85] mb-8 text-gradient">
          REAL <br/> MAGIC.
        </h1>
        <p className="text-lg md:text-2xl font-medium text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
          Refresh your world. Experience the bold taste of zero limits and infinite possibilities.
        </p>
        
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
          <button className="bg-white text-black px-10 py-5 rounded-full font-bold text-lg transition-all transform hover:scale-105 hover:bg-coke-silver flex items-center justify-center group">
            Taste the Feeling
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="group border border-white/30 bg-white/5 backdrop-blur-md text-white px-10 py-5 rounded-full font-bold text-lg transition-all hover:bg-white/10 flex items-center justify-center">
            <Play className="mr-2 fill-white group-hover:fill-coke-red group-hover:text-coke-red transition-colors" size={20} />
            Watch Anthem
          </button>
        </div>
      </motion.div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 z-20 opacity-50"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

const ProductShowcase = () => {
  const products = [
    { name: "Coca-Cola Classic", desc: "The original refreshment.", color: "bg-coke-red", img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?q=80&w=800&auto=format&fit=crop" },
    { name: "Zero Sugar", desc: "Zero calories, 100% magic.", color: "bg-black", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop" },
    { name: "Cherry Coke", desc: "A sweet twist on a classic.", color: "bg-red-900", img: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=800&auto=format&fit=crop" },
    { name: "Vanilla Coke", desc: "Smooth, creamy, refreshing.", color: "bg-orange-100", img: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <section id="products" className="py-32 bg-white text-coke-onyx overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">CHOOSE YOUR <br/> REFRESHMENT.</h2>
            <p className="text-xl text-black/60">From the original classic to bold new flavors, there's a magic for everyone.</p>
          </div>
          <button className="group flex items-center font-bold text-lg hover:text-coke-red transition-colors">
            View All Products <ChevronRight className="ml-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="flex space-x-8 overflow-x-auto pb-12 hide-scrollbar snap-x snap-mandatory">
          {products.map((product, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="min-w-[300px] md:min-w-[450px] snap-start group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden mb-8 bg-coke-silver">
                <img 
                  src={product.img} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <button className="w-full bg-white text-black py-4 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    Quick Add to Cart
                  </button>
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-2">{product.name}</h3>
              <p className="text-black/50 font-medium">{product.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MagicLab = () => {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateMagic = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [
            { text: `A cinematic, high-end product photography of a Coca-Cola bottle with a custom label design inspired by: ${prompt}. The bottle is covered in condensation, sitting on a dark reflective surface with vibrant lighting. 4k resolution, professional lighting.` },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
            imageSize: "1K"
          }
        }
      });

      const imagePart = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
      if (imagePart?.inlineData) {
        setGeneratedImage(`data:image/png;base64,${imagePart.inlineData.data}`);
      } else {
        throw new Error("No image generated. Try a different prompt.");
      }
    } catch (err) {
      console.error(err);
      setError("The Magic Lab is currently busy. Please try again in a moment.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="py-32 bg-coke-onyx relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-coke-red)_0%,_transparent_70%)] opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex items-center space-x-3 text-coke-red mb-6">
              <Sparkles size={24} />
              <span className="font-bold tracking-widest uppercase text-sm">AI Magic Lab</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">DESIGN YOUR <br/> OWN MAGIC.</h2>
            <p className="text-xl text-white/60 mb-12 leading-relaxed">
              Use the power of AI to create a unique Coca-Cola bottle inspired by your imagination. 
              Describe your vision, and watch the magic happen.
            </p>
            
            <div className="space-y-6">
              <div className="relative">
                <input 
                  type="text" 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., Cyberpunk Tokyo, Starry Night, Tropical Paradise..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-lg focus:outline-hidden focus:border-coke-red transition-colors placeholder:text-white/20"
                />
                <button 
                  onClick={generateMagic}
                  disabled={isGenerating || !prompt}
                  className="absolute right-2 top-2 bottom-2 bg-coke-red hover:bg-red-700 disabled:bg-white/10 disabled:cursor-not-allowed text-white px-8 rounded-xl font-bold transition-all flex items-center"
                >
                  {isGenerating ? "Creating..." : "Generate"}
                </button>
              </div>
              {error && <p className="text-coke-red text-sm font-medium">{error}</p>}
            </div>
          </div>

          <div className="relative aspect-square glass-card flex items-center justify-center overflow-hidden group">
            {generatedImage ? (
              <motion.img 
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                src={generatedImage} 
                alt="Generated Magic" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-12">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                  <Sparkles className="text-white/20" size={40} />
                </div>
                <p className="text-white/40 font-medium italic">Your creation will appear here...</p>
              </div>
            )}
            {isGenerating && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-4 border-coke-red border-t-transparent rounded-full animate-spin mb-4" />
                <p className="font-bold tracking-widest uppercase text-xs">Brewing Magic...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Sustainability = () => {
  return (
    <section id="sustainability" className="py-32 bg-white text-coke-onyx">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative rounded-[40px] overflow-hidden aspect-square shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1000&auto=format&fit=crop" 
                alt="Sustainability" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-coke-red/10 mix-blend-multiply" />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="flex items-center space-x-3 text-green-600 mb-6">
              <Recycle size={24} />
              <span className="font-bold tracking-widest uppercase text-sm">Our Promise</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">A WORLD <br/> WITHOUT WASTE.</h2>
            <p className="text-xl text-black/60 mb-12 leading-relaxed">
              We're on a mission to collect and recycle every bottle or can we sell by 2030. 
              Refreshing the world also means protecting the planet we all share.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div>
                <div className="text-4xl font-black text-coke-red mb-2">100%</div>
                <p className="text-sm font-bold text-black/40 uppercase tracking-wider">Recyclable Packaging</p>
              </div>
              <div>
                <div className="text-4xl font-black text-coke-red mb-2">25%</div>
                <p className="text-sm font-bold text-black/40 uppercase tracking-wider">Recycled Material</p>
              </div>
            </div>
            <button className="bg-coke-onyx text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-black transition-all transform hover:scale-105">
              Learn About Our Impact
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-coke-onyx pt-32 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-32">
          <div className="col-span-2">
            <div className="text-4xl font-black tracking-tighter mb-8">COCA-COLA<span className="text-coke-red">.</span></div>
            <p className="text-white/40 max-w-xs mb-8">Bringing magic to every moment since 1886. Refreshing the world, one sip at a time.</p>
            <div className="flex space-x-4">
              {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-coke-red transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-white/40">Products</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-coke-red transition-colors">Coca-Cola Classic</a></li>
              <li><a href="#" className="hover:text-coke-red transition-colors">Zero Sugar</a></li>
              <li><a href="#" className="hover:text-coke-red transition-colors">Diet Coke</a></li>
              <li><a href="#" className="hover:text-coke-red transition-colors">Flavors</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-white/40">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-coke-red transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-coke-red transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-coke-red transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-coke-red transition-colors">Investors</a></li>
            </ul>
          </div>
          <div className="col-span-2">
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-white/40">Stay Refreshed</h4>
            <p className="text-sm text-white/40 mb-6">Subscribe to get exclusive drops, music news, and more.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 rounded-l-full px-6 py-3 flex-1 focus:outline-hidden focus:border-coke-red transition-colors"
              />
              <button className="bg-white text-black px-6 py-3 rounded-r-full font-bold hover:bg-coke-silver transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6 text-xs font-bold uppercase tracking-widest text-white/20">
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
          <div>© 2026 THE COCA-COLA COMPANY. ALL RIGHTS RESERVED.</div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-coke-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ProductShowcase />
        <MagicLab />
        <Sustainability />
        
        {/* Experience Section */}
        <section id="campaigns" className="py-32 bg-coke-onyx overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-20 text-center">EXPERIENCE THE MAGIC.</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Coke Studio", desc: "Where music meets magic.", img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop" },
                { title: "Gaming Collabs", desc: "Level up your refreshment.", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop" },
                { title: "Vintage Merch", desc: "Nostalgia in every thread.", img: "https://images.unsplash.com/photo-1562183241-b937e95585b6?q=80&w=800&auto=format&fit=crop" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  className="relative aspect-[3/4] rounded-[32px] overflow-hidden group cursor-pointer"
                >
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent p-8 flex flex-col justify-end">
                    <h3 className="text-3xl font-bold mb-2">{item.title}</h3>
                    <p className="text-white/60 mb-6">{item.desc}</p>
                    <button className="w-fit flex items-center font-bold text-coke-red group-hover:text-white transition-colors">
                      Explore <ChevronRight size={18} className="ml-1" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gamified Conversion Block */}
        <section className="py-32 bg-white text-coke-onyx overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">SPIN FOR MAGIC.</h2>
            <p className="text-xl text-black/60 mb-12 max-w-xl mx-auto">Unlock exclusive flavors, digital collectibles, and limited-edition merch.</p>
            
            <div className="relative w-64 h-64 md:w-96 md:h-96 mx-auto mb-12">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-full h-full border-8 border-coke-red rounded-full flex items-center justify-center p-4 relative"
              >
                <div className="absolute inset-0 border-4 border-dashed border-coke-red/20 rounded-full" />
                <img 
                  src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=400&auto=format&fit=crop" 
                  alt="Bottle" 
                  className="w-1/2 h-auto object-contain drop-shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 w-8 h-12 bg-coke-red clip-path-triangle" style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }} />
            </div>

            <div className="max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email to spin" 
                className="w-full bg-coke-silver border border-black/5 rounded-2xl px-6 py-5 text-lg focus:outline-hidden focus:border-coke-red transition-colors mb-4"
              />
              <button className="w-full bg-coke-red text-white py-5 rounded-2xl font-black text-xl hover:bg-red-700 transition-all transform hover:scale-105 shadow-xl">
                SPIN THE BOTTLE
              </button>
            </div>
          </div>
        </section>

        {/* Store Locator CTA */}
        <section className="py-20 bg-coke-red text-white">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex items-center gap-8">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <MapPin size={32} />
              </div>
              <div>
                <h3 className="text-3xl font-black tracking-tight mb-2">FIND MAGIC NEAR YOU.</h3>
                <p className="font-medium opacity-80">Locate your nearest Coca-Cola retailer or vending machine.</p>
              </div>
            </div>
            <button className="bg-white text-coke-red px-10 py-5 rounded-full font-bold text-lg hover:bg-coke-silver transition-all transform hover:scale-105 shadow-xl">
              Open Store Locator
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
