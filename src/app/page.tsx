import { Suspense } from 'react';
import { Search, MapPin, Activity, ShieldCheck, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MOCK_HOSPITALS } from '@/services/mockData';
import { HospitalCard } from '@/components/shared/HospitalCard';
import { SmartSearchBar } from '@/components/shared/SmartSearchBar';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background -z-10" />
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
            <Activity className="mr-2 h-4 w-4" />
            <span>Next-Generation Healthcare Discovery</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl">
            Find the <span className="text-gradient">Right Healthcare</span> at the Right Time.
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10">
            Intelligent natural language search to discover, compare, and book hospitals and diagnostic services near you.
          </p>
          
          {/* Search Bar */}
          <Suspense fallback={<div className="h-12 w-full max-w-3xl glass rounded-full p-2" />}>
            <SmartSearchBar />
          </Suspense>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose MediCompare?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We bring transparency to healthcare by helping you compare based on price, quality, and convenience.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[ 
              { icon: ShieldCheck, title: 'Verified Reviews', desc: 'Real experiences from verified patients.' },
              { icon: Activity, title: 'Price Transparency', desc: 'Know the estimated costs before you book.' },
              { icon: Clock, title: 'Save Time', desc: 'View estimated wait times and book instant slots.' }
            ].map((feature, i) => (
              <div key={i} className="glass p-8 rounded-3xl flex flex-col items-center text-center hover:border-primary/50 transition-colors">
                <div className="h-14 w-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 text-primary">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hospitals */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Top Rated Hospitals</h2>
              <p className="text-muted-foreground">Discover the best healthcare facilities in your area.</p>
            </div>
            <Button variant="ghost" className="hidden sm:flex">
              View All Hospitals
            </Button>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_HOSPITALS.map(hospital => (
              <HospitalCard key={hospital.id} hospital={hospital} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
