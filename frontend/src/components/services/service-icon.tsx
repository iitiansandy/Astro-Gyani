import { Briefcase, Gem, Hash, Heart, Home, IndianRupee, type LucideIcon } from "lucide-react";
import type { ServiceIconName } from "@/data/services";

const icons: Record<ServiceIconName, LucideIcon> = {
  relationships: Heart,
  career: Briefcase,
  finance: IndianRupee,
  marriage: Gem,
  numerology: Hash,
  vastu: Home,
};

export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}
