import { Link } from 'react-router-dom';
import { ShoppingBag, Shield, Sparkles, MapPin, Clock, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import mallHero from '@/assets/mall-hero.jpg';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={mallHero} 
            alt="Super Mall Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/80" />
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
          <div className="animate-fade-in">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-accent" />
              <span className="text-accent font-semibold tracking-wider uppercase text-sm">Welcome to</span>
              <Sparkles className="w-8 h-8 text-accent" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-4 tracking-tight">
              Super <span className="text-accent">Mall</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-2xl mx-auto mb-8 font-light">
              Your Premium Shopping Destination in the Heart of India
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/login">
                <Button size="lg" className="gradient-primary text-primary-foreground px-8 py-6 text-lg font-semibold shadow-glow hover:scale-105 transition-transform duration-300">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Enter Mall
                </Button>
              </Link>
              
              <Link to="/admin-login">
                <Button size="lg" variant="outline" className="border-2 border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10 backdrop-blur-sm px-8 py-6 text-lg font-semibold hover:bg-primary-foreground/20 hover:border-primary-foreground/50 transition-all duration-300">
                  <Shield className="w-5 h-5 mr-2" />
                  Admin Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Bottom Info Bar */}
        <div className="absolute bottom-0 left-0 right-0 glass py-6">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-8 text-primary-foreground/90">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-sm">MG Road, Bangalore</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-sm">10:00 AM - 10:00 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-sm">+91 80 1234 5678</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Experience <span className="text-gradient">Premium</span> Shopping
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🛍️', title: '200+ Stores', desc: 'From Indian brands to international labels' },
              { icon: '🍽️', title: 'Food Court', desc: 'Multi-cuisine restaurants and cafes' },
              { icon: '🎬', title: 'Entertainment', desc: 'Multiplex cinema and gaming zone' },
            ].map((feature, index) => (
              <div 
                key={index}
                className="gradient-card rounded-2xl p-8 text-center shadow-elevated hover:shadow-glow transition-all duration-300 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
