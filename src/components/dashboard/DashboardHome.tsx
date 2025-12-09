import { Sparkles, Store, Tag, Users } from 'lucide-react';
import mallHero from '@/assets/mall-hero.jpg';

const DashboardHome = () => {
  const stats = [
    { label: 'Total Shops', value: '200+', icon: Store, color: 'bg-primary' },
    { label: 'Active Offers', value: '50+', icon: Tag, color: 'bg-secondary' },
    { label: 'Daily Visitors', value: '10K+', icon: Users, color: 'bg-accent' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="relative rounded-3xl overflow-hidden h-64 md:h-80">
        <img 
          src={mallHero} 
          alt="Super Mall" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-foreground/40" />
        <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <span className="text-accent font-medium text-sm">Welcome to</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-2">
            Super Mall
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-md">
            Your premium shopping destination with 4 floors of endless possibilities
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div 
            key={stat.label}
            className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <p className="text-3xl font-bold mb-1">{stat.value}</p>
            <p className="text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Info */}
      <div className="bg-card rounded-2xl p-6 shadow-soft">
        <h2 className="text-xl font-semibold mb-4">Mall Timings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 bg-muted rounded-xl">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <div>
              <p className="font-medium">Weekdays</p>
              <p className="text-sm text-muted-foreground">10:00 AM - 10:00 PM</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-muted rounded-xl">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <div>
              <p className="font-medium">Weekends & Holidays</p>
              <p className="text-sm text-muted-foreground">10:00 AM - 11:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
