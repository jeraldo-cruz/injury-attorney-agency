import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { SEO } from "@/components/SEO";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO 
        title="About Us | Legal Marketing Experts" 
        description="Learn how Injury Attorney Agency became the premier digital marketing partner dedicated exclusively to personal injury law practices."
      />
      <Navbar />
      
      <main className="flex-1">
        <section className="pt-24 pb-16 bg-muted/30">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">About Injury Attorney Agency</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We are a specialized marketing firm dedicated exclusively to the growth and success of personal injury law practices.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="mb-6">
                Founded with a singular mission—to bridge the gap between accident victims seeking justice and the attorneys capable of fighting for them—Injury Attorney Agency has grown into a premier partner for law firms nationwide.
              </p>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Our Mission</h2>
              <p className="mb-6">
                We believe that great attorneys should spend their time litigating, not prospecting. Our mission is to build robust, predictable client acquisition pipelines that deliver qualified, exclusive cases directly to your firm's intake team.
              </p>
              <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Why Personal Injury?</h2>
              <p className="mb-6">
                Personal injury marketing is arguably the most competitive vertical in the digital space. Generic marketing agencies fail because they don't understand the urgency, the compliance requirements, or the sheer cost-per-click of legal search terms. We specialize because specialization is the only way to win in this space.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}