import { Mail } from "lucide-react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function ChatWidget() {
  const location = useLocation();

  if (location.pathname.replace(/\/+$/, "") === "/contact") return null;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Button asChild className="h-12 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-300 px-5">
        <a href="mailto:doug.rudd@thecampaignlab.org" aria-label="Email Doug Rudd about agency services">
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email Doug
        </a>
      </Button>
    </div>
  );
}
