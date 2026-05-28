import { cn } from "../../ui/utils";

interface LogoProps {
  className?: string;
}

export function FedExLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn("w-full h-full", className)}>
      <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
      <text x="50" y="58" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="28" textAnchor="middle">
        <tspan fill="#4D148C">Fed</tspan>
        <tspan fill="#FF6600">Ex</tspan>
      </text>
    </svg>
  );
}

export function UPSLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn("w-full h-full", className)}>
      <circle cx="50" cy="50" r="48" fill="#351C15" />
      <text x="50" y="58" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="28" fill="#FFB500" textAnchor="middle">UPS</text>
    </svg>
  );
}

export function DHLLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn("w-full h-full", className)}>
      <circle cx="50" cy="50" r="48" fill="#FFCC00" />
      <text x="50" y="58" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="28" fill="#D40511" textAnchor="middle">DHL</text>
    </svg>
  );
}

export function USPSLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn("w-full h-full", className)}>
      <circle cx="50" cy="50" r="48" fill="#004B87" />
      <text x="50" y="58" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="24" fill="#FFFFFF" textAnchor="middle">USPS</text>
    </svg>
  );
}

export function getDeliveryPartnerLogo(partnerId: string, className?: string) {
  switch (partnerId) {
    case "fedex-express":
      return <FedExLogo className={className} />;
    case "ups-next-day":
      return <UPSLogo className={className} />;
    case "dhl-same-day":
      return <DHLLogo className={className} />;
    case "usps-priority":
      return <USPSLogo className={className} />;
    default:
      return null;
  }
}
