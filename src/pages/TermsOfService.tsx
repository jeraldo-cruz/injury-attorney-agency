import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { SEO } from "@/components/SEO";

export default function TermsOfService() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO 
        title="Terms of Service | Injury Attorney Agency" 
        description="Read the Terms of Service for Injury Attorney Agency to understand your rights and responsibilities when using our platform."
      />
      <Navbar />
      
      <main className="flex-1 py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">Terms of Service</h1>
          <div className="prose prose-lg text-muted-foreground max-w-none">
            <p className="mb-4">Last Updated: {new Date().toLocaleDateString()}</p>
            <p className="mb-6">
              Welcome to Injury Attorney Agency. By accessing or using our website and services, you agree to be bound by these Terms of Service and all applicable laws and regulations.
            </p>
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">1. Acceptance of Terms</h2>
            <p className="mb-4">
              By engaging with our marketing services, forms, and lead generation systems, you agree that you are an authorized representative of your personal injury law firm and have the authority to accept these terms on its behalf.
            </p>
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">2. Services Provided</h2>
            <p className="mb-4">
              Injury Attorney Agency provides digital marketing services specifically for the legal sector, including but not limited to SEO, PPC management, and CRM intake automation. All deliverables, timelines, and outcomes are subject to the specific agreements outlined in your service contract.
            </p>
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">3. User Obligations</h2>
            <p className="mb-4">
              You agree to provide accurate and complete information during your intake process and maintain the security of any provided credentials. You are responsible for ensuring your use of our services complies with local, state, and national advertising rules for attorneys, including State Bar Association guidelines.
            </p>
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">4. Limitation of Liability</h2>
            <p className="mb-4">
              We strive to deliver the highest quality marketing services; however, we do not guarantee specific case outcomes, settlements, or lead volumes beyond what is explicitly outlined in your contract. Injury Attorney Agency shall not be liable for any indirect, incidental, or consequential damages resulting from the use of our services.
            </p>
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">5. Contact Information</h2>
            <p className="mb-4">
              For any questions or concerns regarding these Terms of Service, please contact us at <a href="mailto:doug.rudd@thecampaignlab.org" className="text-primary underline underline-offset-4 break-all">doug.rudd@thecampaignlab.org</a>.
            </p>
          </div>
        </div>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}
