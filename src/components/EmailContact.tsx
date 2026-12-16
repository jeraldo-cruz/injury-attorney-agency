import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function EmailContact() {
  return (
    <Card className="bg-card border-border shadow-xl min-w-0 overflow-hidden">
      <CardContent className="p-6 sm:p-10">
        <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-8">
          <Mail className="h-7 w-7 text-accent" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">Let’s talk growth</p>
        <h2 className="text-3xl font-bold text-foreground mb-4">Connect with Doug</h2>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Email Doug Rudd to discuss your firm’s marketing goals, explore our services, or coordinate a consultation time.
        </p>
        <a
          href="mailto:doug.rudd@thecampaignlab.org"
          className="block w-fit max-w-full break-all text-lg sm:text-xl font-semibold text-primary underline underline-offset-4 decoration-primary/30 hover:decoration-primary rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 mb-6"
        >
          doug.rudd@thecampaignlab.org
        </a>
        <Button asChild size="lg" className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl font-semibold text-base">
          <a href="mailto:doug.rudd@thecampaignlab.org">
            Email Doug
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </Button>
        <p className="mt-5 text-sm text-muted-foreground leading-relaxed">
          Opens your email app. You can also copy the address into your preferred email service. Consultation times are arranged directly by email.
        </p>
      </CardContent>
    </Card>
  );
}
