import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { SEO } from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Megaphone, Database, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Services() {
  const services = [
    {
      icon: Search,
      title: "Search Engine Dominance",
      description: "Capture high-intent searches when victims are looking for immediate representation.",
      features: ["Local SEO Maps Optimization", "High-intent Paid Search (PPC)", "Technical Site Audits", "Competitor Keyword Conquesting"]
    },
    {
      icon: Database,
      title: "Intake & CRM Integration",
      description: "Never lose a lead to poor follow-up. We build systems that qualify and convert.",
      features: ["24/7 Automated Chat/Intake", "Supabase/Vendasta CRM Sync", "Instant Lead Notifications", "Automated Follow-up Sequences"]
    },
    {
      icon: Megaphone,
      title: "Brand & Content Strategy",
      description: "Establish unshakeable authority in your local market.",
      features: ["Authoritative Legal Content", "Video Production Strategy", "Review Generation", "Social Proof Marketing"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO 
        title="Services | SEO, PPC & Lead Intake" 
        description="End-to-end client acquisition systems built exclusively for the personal injury vertical. Explore our SEO, PPC, and automated CRM intake solutions."
      />
      <Navbar />
      
      <main className="flex-1">
        <section className="pt-24 pb-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Marketing Solutions for Modern Law Firms</h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto">
              End-to-end client acquisition systems built exclusively for the personal injury vertical.
            </p>
          </div>
        </section>

        <section className="py-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <Card key={i} className="bg-card border-border h-full">
                  <CardContent className="p-8 flex flex-col h-full">
                    <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground mb-4">{service.title}</h2>
                    <p className="text-muted-foreground mb-8 line-clamp-3">{service.description}</p>
                    
                    <ul className="space-y-4 mt-auto mb-8">
                      {service.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                          <span className="text-foreground/80 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-20 text-center bg-muted/50 rounded-3xl p-12 border border-border">
              <h3 className="text-3xl font-bold text-foreground mb-6">Not sure what you need?</h3>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Every market is different. We offer a free, comprehensive market analysis to show you exactly where you're losing cases to competitors.
              </p>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8">
                <Link to="/contact">Request Market Analysis</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}