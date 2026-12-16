import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { SEO } from "@/components/SEO";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO 
        title="Privacy Policy | Injury Attorney Agency" 
        description="Our privacy policy details how we handle information, cookies, and protect data for law firms and leads."
      />
      <Navbar />
      
      <main className="flex-1 py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>
          <div className="prose prose-lg text-muted-foreground max-w-none">
            <p className="mb-4">Last Updated: {new Date().toLocaleDateString()}</p>
            <p className="mb-6">
              At Injury Attorney Agency, we are committed to protecting your privacy and ensuring the security of your personal and firm information. This Privacy Policy outlines how we collect, use, and safeguard your data.
            </p>
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">1. Information We Collect</h2>
            <p className="mb-4">
              Our website provides email links for contacting the agency about marketing services. If you send us an email, the information you choose to include—such as your name, contact information, company, and marketing goals—is handled by the relevant email providers. We do not collect inquiry details through a website form. Do not include confidential client information, medical information, or personal-injury case details.
            </p>
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">2. How We Use Your Information</h2>
            <p className="mb-4">
              If you contact us directly, information you choose to share is used to:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Provide, maintain, and improve our marketing services.</li>
              <li>Communicate with you regarding consultations and service updates.</li>
              <li>Understand your firm's marketing needs.</li>
              <li>Comply with legal obligations.</li>
            </ul>
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">3. Data Security</h2>
            <p className="mb-4">
              Email links open your email app; you control whether to send a message. Opening a draft does not send an email or confirm receipt. Email is handled by the relevant email providers, so please share only the business information needed to discuss agency services and do not send confidential or sensitive material.
            </p>
            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">4. Contact Us</h2>
            <p className="mb-4">
              If you have any questions about this Privacy Policy, please contact us at <a href="mailto:doug.rudd@thecampaignlab.org" className="text-primary underline underline-offset-4 break-all">doug.rudd@thecampaignlab.org</a>.
            </p>
          </div>
        </div>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}