import { Link } from "react-router-dom";
import { Scale, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0A1128] text-white pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          <div className="space-y-6 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="bg-gradient-to-br from-primary to-blue-800 p-2.5 rounded-xl">
                <Scale className="h-5 w-5 text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white whitespace-nowrap">
                Injury Attorney <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-400">Agency</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed font-light">
              Premium marketing and acquisition solutions designed exclusively for personal injury law practices seeking absolute market dominance.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6 text-white tracking-tight">Quick Links</h3>
            <ul className="space-y-4 text-sm font-light">
              <li><Link to="/about" className="text-white/60 hover:text-accent transition-colors">About the Agency</Link></li>
              <li><Link to="/services" className="text-white/60 hover:text-accent transition-colors">Acquisition Systems</Link></li>
              <li><Link to="/contact" className="text-white/60 hover:text-accent transition-colors">Strategy Session</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6 text-white tracking-tight">Capabilities</h3>
            <ul className="space-y-4 text-sm font-light text-white/60">
              <li>High-Intent Search (PPC)</li>
              <li>Local SEO Dominance</li>
              <li>24/7 Guided Intake Automation</li>
              <li>CRM & Pipeline Integration</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6 text-primary-foreground tracking-tight">Contact Us</h3>
            <div className="space-y-4 text-sm font-light text-primary-foreground/70">
              <p>Connect with Doug Rudd about your firm’s marketing goals.</p>
              <a href="mailto:doug.rudd@thecampaignlab.org" className="flex items-start gap-3 hover:text-accent transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-primary">
                <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="min-w-0 break-all">doug.rudd@thecampaignlab.org</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  326 Main St<br />
                  Grand Junction, CO 81501
                </address>
              </div>
              <a href="tel:+19705491023" className="flex items-start gap-3 hover:text-accent transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-primary">
                <Phone className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span>(970) 549-1023</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40 font-light">
            &copy; {new Date().getFullYear()} Injury Attorney Agency. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-light">
            <Link to="/privacy-policy" className="text-white/40 hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-white/40 hover:text-accent transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}