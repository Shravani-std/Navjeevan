import {
  Milk,
  Droplet,
  Square,
  CircleDot,
  Sparkles,
  GlassWater,
  Soup,
  Truck,
  FlaskConical,
  PackageCheck,
  ShieldCheck,
  BadgeCheck,
  Award,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Milk,
  Droplet,
  Square,
  CircleDot,
  Sparkles,
  GlassWater,
  Soup,
  Truck,
  FlaskConical,
  PackageCheck,
  ShieldCheck,
  BadgeCheck,
  Award,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Milk;
}
