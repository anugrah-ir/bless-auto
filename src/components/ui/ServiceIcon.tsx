import {
  Activity,
  Award,
  Clock,
  Cog,
  Compass,
  Cpu,
  Disc,
  GitBranch,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Wrench,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import type { ValuePillar } from "@/data/content";

interface ServiceIconProps {
  name: ServiceItem["iconName"];
  className?: string;
}

export function ServiceIcon({ name, className }: ServiceIconProps) {
  switch (name) {
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "activity":
      return <Activity className={className} aria-hidden="true" />;
    case "git-branch":
      return <GitBranch className={className} aria-hidden="true" />;
    case "sliders":
      return <Sliders className={className} aria-hidden="true" />;
    case "disc":
      return <Disc className={className} aria-hidden="true" />;
    case "shield-alert":
      return <ShieldAlert className={className} aria-hidden="true" />;
    case "search-check":
      return <SearchCheck className={className} aria-hidden="true" />;
  }
}

interface PillarIconProps {
  name: ValuePillar["iconName"];
  className?: string;
}

export function PillarIcon({ name, className }: PillarIconProps) {
  switch (name) {
    case "shield-check":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "cog":
      return <Cog className={className} aria-hidden="true" />;
    case "clock":
      return <Clock className={className} aria-hidden="true" />;
    case "award":
      return <Award className={className} aria-hidden="true" />;
  }
}
