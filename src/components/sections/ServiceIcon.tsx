import { Compass, Cpu, Globe, Layers, Shield, Workflow } from "lucide-react";
import type { ServiceItem } from "@/types";

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "globe":
      return <Globe className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "shield":
      return <Shield className={className} />;
    case "workflow":
      return <Workflow className={className} />;
    case "compass":
    default:
      return <Compass className={className} />;
  }
}
