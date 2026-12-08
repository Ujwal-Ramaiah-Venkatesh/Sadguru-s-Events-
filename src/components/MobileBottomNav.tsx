import { BookOpen, Briefcase, Home, Images, PhoneCall } from 'lucide-react';
import { NavSectionId, PRIMARY_NAV_ITEMS } from './Navbar';

interface MobileBottomNavProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

const TAB_ICONS: Record<NavSectionId, typeof Home> = {
  home: Home,
  services: Briefcase,
  gallery: Images,
  brochures: BookOpen,
  contact: PhoneCall,
};

export function MobileBottomNav({ activeSection, onNavigate }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-accent/25 bg-brand-deep/95 text-canvas backdrop-blur-lg pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="grid h-[4.25rem] grid-cols-5 items-center px-1">
        {PRIMARY_NAV_ITEMS.map((item) => {
          const Icon = TAB_ICONS[item.id];
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center gap-1 rounded-lg py-1.5 transition-colors ${
                isActive ? 'text-accent-light' : 'text-canvas/65 hover:text-canvas'
              }`}
            >
              <span
                className={`flex h-7 w-10 items-center justify-center rounded-md transition-colors ${
                  isActive ? 'bg-accent/20 text-accent-light' : ''
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-[10px] font-semibold tracking-wide">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
