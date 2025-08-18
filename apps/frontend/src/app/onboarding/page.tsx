import { ServiceOnboarding } from "@/components/ServiceOnboarding";

export default function OnboardingPage() {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">
          Welcome to CorporateWebPro Agency Digital Reporting
        </h1>
        <p className="text-muted text-lg">
          Let&apos;s get your marketing platforms connected to start tracking
          your digital platforms performance
        </p>
      </div>

      <ServiceOnboarding />
    </div>
  );
}
