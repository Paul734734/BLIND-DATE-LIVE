import type { SVGProps } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Crown,
  Flame,
  Gift,
  Heart,
  Home,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Play,
  RotateCw,
  Search,
  Send,
  Settings,
  Sparkles,
  Star,
  Trophy,
  User,
  X,
  type LucideIcon,
} from 'lucide-react';

const ICONS = {
  accueil: Home,
  coeur: Heart,
  messages: MessageCircle,
  defis: Trophy,
  profil: User,
  evenements: Calendar,
  classement: BarChart3,
  couple: Heart,
  abonnement: Crown,
  parametres: Settings,
  recherche: Search,
  cloche: Bell,
  envoyer: Send,
  cadeau: Gift,
  fleche: ArrowRight,
  retour: ArrowLeft,
  bas: ChevronDown,
  fermer: X,
  coche: Check,
  succes: CheckCircle2,
  alerte: AlertCircle,
  recharger: RotateCw,
  lecture: Play,
  flamme: Flame,
  etoile: Star,
  verifie: BadgeCheck,
  lieu: MapPin,
  plus: MoreHorizontal,
  etincelle: Sparkles,
} as const satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'ref' | 'name'> & {
  name: IconName;
  size?: number;
  filled?: boolean;
  label?: string;
};

export function Icon({ name, size = 20, filled = false, label, ...rest }: IconProps) {
  const Component = ICONS[name];
  return (
    <Component
      size={size}
      strokeWidth={2}
      fill={filled ? 'currentColor' : 'none'}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      focusable="false"
      {...rest}
    />
  );
}
