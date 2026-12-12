import { profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export function SocialLinks() {
  return (
    <div className="preview-social">
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub (opens in a new tab)"
        className="identity-link"
      >
        <GitHubIcon />
        <span>GitHub</span>
      </a>

      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn (opens in a new tab)"
        className="identity-link"
      >
        <LinkedInIcon />
        <span>LinkedIn</span>
      </a>

      <a href={`mailto:${profile.email}`} className="identity-link">
        <MailIcon />
        <span>Email</span>
      </a>
    </div>
  );
}
