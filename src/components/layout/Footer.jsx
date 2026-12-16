import { config } from '../../data/config.js';
import { navigationLinks } from '../../data/navigation.js';
import { profile } from '../../data/profile.js';
import NavItem from '../ui/NavItem.jsx';
import SocialLink from '../ui/SocialLink.jsx';

export default function Footer() {
  return (
    <footer className="flex flex-col gap-12 px-4 pb-16 text-center tablet:px-6">
      <p className="text-[min(88px,23vw)] leading-none tracking-[-0.02em] tablet:text-[100px] tablet:leading-[1.2] desktop:text-[148px]">
        <em className="font-serif">{profile.firstName}</em>{' '}
        <span className="font-bold">{profile.lastName}</span>
      </p>
      <div className="flex flex-col items-center gap-6 desktop:grid desktop:grid-cols-3">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 tablet:gap-x-4 desktop:justify-self-start desktop:gap-x-6">
          {navigationLinks.map((link) => (
            <li key={link.sectionId}>
              <NavItem href={`#${link.sectionId}`}>{link.label}</NavItem>
            </li>
          ))}
        </ul>
        <ul className="flex gap-6 desktop:justify-self-center">
          {config.socialLinks.map((social) => (
            <li key={social.label} className="flex">
              <SocialLink {...social} />
            </li>
          ))}
        </ul>
        <p className="text-sm leading-[1.3] text-muted desktop:justify-self-end">{profile.copyright}</p>
      </div>
    </footer>
  );
}