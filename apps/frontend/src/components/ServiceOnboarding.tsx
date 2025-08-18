"use client";

import { useState } from "react";

interface ServiceConfig {
  name: string;
  icon: string;
  description: string;
  apiEndpoint: string;
  oauthUrl: string;
  status: "disconnected" | "connecting" | "connected" | "error";
}

const services: Omit<ServiceConfig, "status">[] = [
  {
    name: "Google Ads",
    icon: "📊",
    description:
      "Connect your Google Ads account to track campaigns, CPC, and conversions",
    apiEndpoint: "/api/integrations/google-ads",
    oauthUrl: "/api/auth/google-ads"
  },
  {
    name: "Google My Business",
    icon: "🏢",
    description:
      "Monitor profile views, direction requests, and review ratings",
    apiEndpoint: "/api/integrations/gmb",
    oauthUrl: "/api/auth/gmb"
  },
  {
    name: "Meta Business",
    icon: "📱",
    description: "Track Facebook and Instagram performance metrics",
    apiEndpoint: "/api/integrations/meta",
    oauthUrl: "/api/auth/meta"
  },
  {
    name: "X (Twitter)",
    icon: "🐦",
    description: "Monitor X performance and engagement metrics",
    apiEndpoint: "/api/integrations/x",
    oauthUrl: "/api/auth/x"
  },
  {
    name: "LinkedIn",
    icon: "💼",
    description: "Track LinkedIn company page performance",
    apiEndpoint: "/api/integrations/linkedin",
    oauthUrl: "/api/auth/linkedin"
  },
  {
    name: "Google Search Console",
    icon: "🔍",
    description: "Monitor SEO performance and keyword rankings",
    apiEndpoint: "/api/integrations/gsc",
    oauthUrl: "/api/auth/gsc"
  }
];

export function ServiceOnboarding() {
  const [serviceStatuses, setServiceStatuses] = useState<
    Record<string, ServiceConfig["status"]>
  >(Object.fromEntries(services.map((s) => [s.name, "disconnected"])));

  const handleConnect = async (service: Omit<ServiceConfig, "status">) => {
    setServiceStatuses((prev) => ({ ...prev, [service.name]: "connecting" }));

    try {
      // Redirect to OAuth endpoint
      const clientId = "demo-client-id";
      // In real app, get from context
      const oauthUrl = `${service.oauthUrl}?client_id=${clientId}`;
      window.location.href = oauthUrl;
    } catch {
      setServiceStatuses((prev) => ({ ...prev, [service.name]: "error" }));
    }
  };

  const getStatusColor = (status: ServiceConfig["status"]) => {
    switch (status) {
      case "connected":
        return "text-green-400";
      case "connecting":
        return "text-yellow-400";
      case "error":
        return "text-red-400";
      default:
        return "text-muted";
    }
  };

  const getStatusText = (status: ServiceConfig["status"]) => {
    switch (status) {
      case "connected":
        return "Connected";
      case "connecting":
        return "Connecting...";
      case "error":
        return "Connection Failed";
      default:
        return "Not Connected";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Connect Your Services</h2>
        <p className="text-muted">
          Connect your marketing platforms to start tracking performance
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => {
          const status = serviceStatuses[service.name];
          return (
            <div
              key={service.name}
              className="bg-surface/60 border border-white/10 rounded-xl p-6"
            >
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
              <p className="text-muted mb-4">{service.description}</p>

              <div className="flex items-center justify-between mb-4">
                <span className={`text-sm ${getStatusColor(status)}`}>
                  {getStatusText(status)}
                </span>
                {status === "connected" && (
                  <span className="text-green-400">✓</span>
                )}
              </div>

              <button
                onClick={() => handleConnect(service)}
                disabled={status === "connecting" || status === "connected"}
                className={`w-full py-2 px-4 rounded font-medium transition-colors ${
                  status === "connected"
                    ? "bg-green-600 text-white cursor-not-allowed"
                    : status === "connecting"
                    ? "bg-muted text-foreground cursor-not-allowed"
                    : "bg-accent text-black hover:bg-accent/90"
                }`}
              >
                {status === "connected"
                  ? "Connected"
                  : status === "connecting"
                  ? "Connecting..."
                  : `Connect ${service.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
