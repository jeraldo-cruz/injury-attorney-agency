import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Target, ShieldCheck, Search, Database, Bot, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Index() {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-accent/20">
      <SEO 
        title="Personal Injury Attorney Marketing" 
        description="Generate high-value, exclusive cases for your personal injury law practice through targeted SEO, PPC, and automated intake systems."
      />
      <Navbar />
      
      <main className="flex-1">
        {/* Premium Hero Section */}
        <section className="relative pt-32 pb-48 overflow-hidden bg-[#0A1128] text-white">
          {/* Background Video */}
          <div className="absolute inset-0 z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-20 mix-blend-luminosity grayscale"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-corporate-office-buildings-and-skyscrapers-in-the-city-4395-large.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A1128]/80 via-[#0A1128]/80 to-[#0A1128] z-10" />
          </div>

          {/* Abstract Glowing Orbs */}
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/40 rounded-full mix-blend-screen filter blur-[120px] animate-pulse-glow z-20" />
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent/20 rounded-full mix-blend-screen filter blur-[150px] animate-float-delayed z-20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-900/30 rounded-full mix-blend-screen filter blur-[100px] animate-float z-20" />
          
          {/* Subtle Grid Pattern overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA1KSIvPjwvc3ZnPg==')] opacity-50 z-20" />

          <div className="container mx-auto px-4 text-center max-w-5xl relative z-30">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-white/90 font-medium text-sm mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 hover:bg-white/10 transition-colors cursor-default">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
              </span>
              The Premier Growth Engine for Injury Law Firms
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] font-extrabold tracking-tighter mb-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Turn Digital Traffic into <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-orange-400 to-accent animate-gradient-x">High-Value Cases</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/60 leading-relaxed mb-12 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 font-light">
              We engineer predictable client acquisition pipelines. Exclusive, hyper-qualified leads delivered straight to your intake team—so you can focus on litigating.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-10 py-7 rounded-2xl text-lg font-semibold shadow-[0_0_40px_-10px_rgba(244,129,32,0.6)] hover:shadow-[0_0_60px_-10px_rgba(244,129,32,0.8)] hover:-translate-y-1 transition-all duration-300 group">
                <Link to="/contact">
                  Discuss Your Strategy
                  <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-10 py-7 rounded-2xl text-lg font-semibold bg-white/5 hover:bg-white/10 border-white/20 text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1">
                <Link to="/services">
                  Explore Our Solutions
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Floating Trust Indicators */}
        <section className="relative z-20 -mt-24 mb-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="glass-card rounded-3xl p-8 md:p-12">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
                {[
                  { icon: Search, title: "SEO", label: "Local Search Strategy" },
                  { icon: Target, title: "PPC", label: "High-Intent Advertising" },
                  { icon: Database, title: "CRM", label: "Connected Intake Systems" },
                  { icon: Bot, title: "AI", label: "Workforce Options" },
                ].map(({ icon: Icon, title, label }) => (
                  <div key={title} className="px-2 sm:px-4">
                    <Icon className="h-6 w-6 text-accent mx-auto mb-4" aria-hidden="true" />
                    <p className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">{title}</p>
                    <p className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-widest">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Total Search Dominance (SEO) */}
        <section className="py-24 bg-background relative overflow-hidden border-t border-border">
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-1/3 h-full bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm tracking-widest uppercase">
                  <Search className="h-4 w-4" /> SEO Dominance
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
                  Capture High-Intent Victims <br className="hidden lg:block"/> 
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">At The Exact Moment</span> They Need You.
                </h2>
                <p className="text-xl text-muted-foreground font-light leading-relaxed">
                  Personal injury SEO isn't just about traffic—it's about owning the digital real estate when a catastrophic event occurs. We deploy proprietary technical SEO frameworks and hyper-local mapping strategies to ensure your firm ranks for the most competitive, high-value injury keywords in your market.
                </p>
                <ul className="space-y-4">
                  {[
                    "Local Service Ads (LSA) & Google Maps Domination",
                    "Technical On-Page Architecture for Maximum Crawlability",
                    "High-Authority Legal Link Building & PR",
                    "Data-Driven Content Engine targeting 'Injury Attorney Near Me'"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="mt-1 bg-accent/10 p-1 rounded-full">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                      </div>
                      <span className="text-lg text-foreground/90 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 rounded-xl text-lg group">
                    <Link to="/services">
                      Explore SEO Strategies
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1.5 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-3xl blur-2xl transform rotate-3"></div>
                <div className="bg-card border border-border premium-shadow rounded-3xl p-8 relative z-10 backdrop-blur-xl">
                  <div className="flex items-center gap-4 mb-8 border-b border-border pb-6">
                    <div className="w-12 h-12 shrink-0 bg-primary text-primary-foreground rounded-xl flex items-center justify-center">
                      <Search className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-foreground">Your Search Strategy</h4>
                      <p className="text-sm text-muted-foreground">Built for your practice and market</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    {[
                      { title: "Understand the opportunity", description: "Research your local competition, search intent, and practice-area priorities." },
                      { title: "Build your search foundation", description: "Align technical SEO, local listings, and useful content with your prospective clients’ searches." },
                      { title: "Measure what matters", description: "Plan reporting around qualified inquiries and agreed business goals." },
                    ].map((item) => (
                      <div key={item.title} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-1" aria-hidden="true" />
                        <div>
                          <h5 className="font-semibold text-foreground mb-1">{item.title}</h5>
                          <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CRM & AI Workforce Sell */}
        <section className="py-24 bg-muted/30 border-y border-border relative">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="glass-panel-dark rounded-[2.5rem] p-10 lg:p-16 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px] -mr-40 -mt-40 group-hover:bg-accent/30 transition-colors duration-700 pointer-events-none" />
              
              <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white font-bold text-sm tracking-widest uppercase mb-2">
                    <Database className="h-4 w-4" /> Beyond Lead Gen
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                    We Even Provide the <span className="text-accent">CRM & AI Workforce</span>
                  </h2>
                  <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed">
                    Getting traffic is only half the battle. If your intake team misses a call at 2 AM, that case goes to your competitor. 
                  </p>
                  <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed">
                    We offer CRM and conversational AI workforce options for your firm, with lead qualification and scheduling capabilities tailored to your approved integrations.
                  </p>
                  <p className="text-sm text-primary-foreground/80 leading-relaxed">
                    Optional services for your firm, configured around your approved business knowledge, connected tools, and a clear handoff to your team.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md">
                    <Database className="h-10 w-10 text-white mb-6" />
                    <h4 className="text-xl font-bold mb-3">Law Firm CRM</h4>
                    <p className="text-white/60 font-light leading-relaxed">
                      Track every lead, measure cost-per-acquisition, and manage your pipeline in one unified, secure dashboard.
                    </p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md">
                    <Bot className="h-10 w-10 text-accent mb-6" />
                    <h4 className="text-xl font-bold mb-3">24/7 AI Agents</h4>
                    <p className="text-white/60 font-light leading-relaxed">
                      Instant conversational responses qualifying case details before human intervention is required.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Services Preview */}
        <section className="py-24 bg-background relative overflow-hidden">
          {/* Subtle background element */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/3 h-full bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="container mx-auto px-4 relative z-10 max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">The Acquisition Pipeline</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 tracking-tight">Our Full-Service Approach</h3>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">
                We handle the complete digital acquisition architecture so your firm can operate at maximum capacity.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Targeted Search Dominance",
                  description: "Hyper-local paid search and SEO campaigns capturing high-intent accident victims the moment they need representation.",
                  icon: Target,
                },
                {
                  title: "Intelligent Intake Systems",
                  description: "24/7 automated chat, guided forms, and seamless CRM integration to qualify leads instantly and book appointments.",
                  icon: TrendingUp,
                },
                {
                  title: "Unshakeable Brand Authority",
                  description: "Establish your firm as the undisputed local authority through technical SEO, review generation, and strategic content.",
                  icon: ShieldCheck,
                },
              ].map((service, i) => (
                <div key={i} className="group relative bg-white rounded-3xl p-10 border border-border premium-shadow premium-shadow-hover overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="h-16 w-16 bg-primary/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                    <service.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors duration-500" />
                  </div>
                  
                  <h4 className="text-2xl font-bold text-foreground mb-4 tracking-tight">{service.title}</h4>
                  <p className="text-muted-foreground leading-relaxed mb-8 font-light text-lg">
                    {service.description}
                  </p>
                  
                  <Link to="/services" className="inline-flex items-center text-primary font-semibold hover:text-accent transition-colors group/link mt-auto">
                    Explore Strategy
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/link:translate-x-1.5 transition-transform" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Premium CTA Banner */}
        <section className="py-32 relative overflow-hidden bg-[#0A1128]">
          <div className="absolute inset-0 bg-primary opacity-20 mix-blend-color-burn" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-gradient-to-r from-accent/20 to-primary/20 rounded-full mix-blend-screen filter blur-[100px]" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-8 tracking-tighter">
                Ready to Dominate Your Market?
              </h2>
              <p className="text-2xl text-white/70 mb-12 font-light leading-relaxed">
                Partner with us to build a predictable, scalable pipeline of exclusive personal injury cases. Your competition is already adapting.
              </p>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-12 py-8 rounded-2xl text-xl font-bold shadow-[0_0_40px_-10px_rgba(244,129,32,0.6)] hover:shadow-[0_0_60px_-10px_rgba(244,129,32,0.8)] hover:-translate-y-1 transition-all duration-300">
                <Link to="/contact">Request Your Market Analysis</Link>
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
