import { pages } from '../data/pages';
import { profile } from '../data/profile';
import { siteConfig } from '../data/siteConfig';
import { DocumentIcon } from './Icons';

interface ResumeButtonProps {
  className?: string;
}

export function ResumeButton({ className = 'btn secondary inline-action' }: ResumeButtonProps) {
  if (!siteConfig.features.showResumeButton) {
    return null;
  }

  if (profile.resumeAvailable) {
    return (
      <a
        href={profile.resumePath}
        target="_blank"
        rel="noopener noreferrer"
        data-resume=""
        className={className}
      >
        {pages.common.resumeViewLabel}
        <DocumentIcon />
      </a>
    );
  }

  return (
    <span
      className="btn secondary inline-action disabled-btn"
      title={pages.common.resumeUnavailableHint}
    >
      {pages.common.resumeComingSoonLabel}
      <DocumentIcon />
    </span>
  );
}
