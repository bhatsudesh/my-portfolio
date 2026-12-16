import { useState } from 'react';
import { motion } from 'motion/react';
import { entranceSpring } from '../../data/motion.js';
import { navigationLinks, SECTION_IDS } from '../../data/navigation.js';
import { profile } from '../../data/profile.js';
import AvailabilityBadge from '../ui/AvailabilityBadge.jsx';
import NavItem from '../ui/NavItem.jsx';
import PillButton from '../ui/PillButton.jsx';
import MenuToggle from './MenuToggle.jsx';
import MobileMenu from './MobileMenu.jsx';

export default function Navbar({ activeSectionId }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 ${isMenuOpen ? 'bg-page' : ''} tablet:bg-transparent`}
      initial={{ opacity: 0, y: -75 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...entranceSpring, delay: 0.7 }}
      onKeyDown={(event) => event.key === 'Escape' && closeMenu()}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between p-4 tablet:px-6">
        <div className="contents tablet:flex tablet:items-center tablet:gap-6">
          <a
            href={`#${SECTION_IDS.top}`}
            onClick={closeMenu}
            aria-label="Back to top"
            className="flex size-10 items-center justify-center rounded-full bg-surface font-bold"
          >
            {profile.initials}
          </a>
          <ul className="hidden h-10 items-center gap-4 rounded-full bg-page px-6 tablet:flex desktop:gap-6">
            {navigationLinks.map((link) => (
              <li key={link.sectionId}>
                <NavItem href={`#${link.sectionId}`} isActive={activeSectionId === link.sectionId}>
                  {link.label}
                </NavItem>
              </li>
            ))}
          </ul>
        </div>

        <div className="contents tablet:flex tablet:items-center tablet:gap-4">
          <AvailabilityBadge label={profile.availability} />
          <div className="hidden tablet:block">
            <PillButton href={`#${SECTION_IDS.contact}`} icon="arrowRight">
              Reach out
            </PillButton>
          </div>
          <MenuToggle isOpen={isMenuOpen} onToggle={() => setIsMenuOpen((open) => !open)} />
        </div>
      </nav>
      <MobileMenu isOpen={isMenuOpen} activeSectionId={activeSectionId} onNavigate={closeMenu} />
    </motion.header>
  );
}
