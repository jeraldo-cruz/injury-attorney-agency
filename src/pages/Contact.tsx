import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { SEO } from "@/components/SEO";
import { EmailContact } from "@/components/EmailContact";
import { CheckCircle2 } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Book a Strategy Session | Firm Intake"
        description="Schedule your free market analysis and strategy session. Start scaling your personal injury case volume today."
      />
      <Navbar />
      <main className="flex-1 pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Ready to scale your case volume?
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Explore a free, no-obligation marketing strategy session for your law firm. We'll audit your current market position and show you exactly where the missed opportunities are.
                </p>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  This page is for prospective agency clients, not people seeking legal representation. Please do not include personal-injury case details or confidential client information.
                </p>
              </div>
              <div className="bg-primary/5 rounded-2xl p-8 border border-primary/10">
                <h3 className="font-bold text-lg text-foreground mb-4">What to expect on our call:</h3>
                <ul className="space-y-4">
                  {[
                    "Deep dive into your current intake process",
                    "Local market search volume analysis",
                    "Competitor gap analysis",
                    "Custom roadmap for predictable lead generation",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-accent shrink-0" aria-hidden="true" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <EmailContact />
          </div>
        </div>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
