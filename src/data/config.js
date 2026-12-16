/** Single place where environment values are read. Defaults live in `.env`. */
import profileImage from '../assets/images/profile.jpeg';
import dotPatternImage from '../assets/images/dot-pattern.png';

const env = import.meta.env;

export const config = {
  resumeUrl: env.VITE_RESUME_URL,
  contactUrl: env.VITE_CONTACT_URL,
  avatarUrl: profileImage,
  dotPatternUrl: dotPatternImage,
  socialLinks: [
    { label: 'LinkedIn', icon: 'linkedin', url: env.VITE_LINKEDIN_URL },
    { label: 'Instagram', icon: 'instagram', url: env.VITE_INSTAGRAM_URL },
    { label: 'GitHub', icon: 'github', url: env.VITE_GITHUB_URL },
  ],
};