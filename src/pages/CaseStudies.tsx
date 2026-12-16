import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function CaseStudies() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Case Studies | Proven ROI for Law Firms"
        description="See how our targeted lead generation and intake systems have transformed the pipelines of personal injury firms across the nation."
      />
      <Navbar />
      <main className="flex-1">
        <section className="pt-28 pb-16 bg-muted/30">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">A Strategy Built Around Your Firm</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore how search marketing, content, and connected intake systems can support your firm’s growth goals.
            </p>
          </div>
        </section>
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="bg-card border border-border rounded-3xl p-8 sm:p-12 premium-shadow text-center">
              <h2 className="text-3xl font-bold text-foreground mb-5">Let’s discuss your market</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Talk with Doug Rudd about your priorities, your local competition, and the marketing services that fit your practice.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <a href="mailto:doug.rudd@thecampaignlab.org"><Mail className="h-4 w-4" aria-hidden="true" />Email Doug</a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/services">Explore Our Services<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
