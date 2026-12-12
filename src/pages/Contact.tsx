import { useState } from 'react';
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  ExternalBoxIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from '../components/Icons';
import { PageTransition } from '../components/PageTransition';
import { pages } from '../data/pages';
import { profile } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

function formatHandle(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export default function Contact() {
  useDocumentMeta({
    title: pages.contact.meta.title,
    description: pages.contact.meta.description,
    path: '/contact',
  });

  const [copied, setCopied] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');

  const handleCopyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(profile.email);
      ok = true;
    } catch {
      ok = false;
    }
    setCopied(ok);
    setCopyStatus(
      ok ? pages.contact.labels.copiedMessage : pages.contact.labels.copyErrorMessage
    );
    window.setTimeout(() => {
      setCopied(false);
      setCopyStatus('');
    }, 2200);
  };

  return (
    <PageTransition>
      <div className="view" data-view="/contact">
        <div className="editorial">
          <div className="wrap">
            <header className="page-title">
              <div>
                <p className="mono">{pages.contact.header.eyebrow}</p>
                <h1 tabIndex={-1}>{pages.contact.header.title}</h1>
              </div>
              <p>{pages.contact.header.description}</p>
            </header>

            <section className="section">
              <div className="section-head">
                <div>
                  <p className="mono">{pages.contact.channelsSection.eyebrow}</p>
                  <h2>{pages.contact.channelsSection.title}</h2>
                </div>
              </div>

              <div className="contact-layout">
                {profile.photoUrl && (
                  <aside className="contact-profile">
                    <img
                      src={profile.photoUrl}
                      alt={profile.name}
                      width="320"
                      height="320"
                      decoding="async"
                    />
                    <div className="contact-profile-text">
                      <strong>{profile.name}</strong>
                      <span>{profile.contactProfileSubtitle}</span>
                    </div>
                  </aside>
                )}

                <div className="contact-list">
                  <div className="contact-row email-contact">
                    <span className="mono contact-method">
                      <MailIcon />
                      {pages.contact.labels.email}
                    </span>
                    <div className="contact-value">
                      <div className="email-line">
                        <a
                          href={`mailto:${profile.email}`}
                          className="email-address"
                        >
                          <strong>{profile.email}</strong>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label={pages.contact.labels.copyTitle}
                          title={pages.contact.labels.copyTitle}
                          className={`email-copy${copied ? ' is-copied' : ''}`}
                        >
                          {copied ? <CheckIcon /> : <CopyIcon />}
                        </button>
                      </div>
                      <small>{pages.contact.labels.emailHint}</small>
                      {copyStatus && (
                        <p className="copy-status" role="status">
                          {copyStatus}
                        </p>
                      )}
                    </div>
                  </div>

                  {profile.phone && (
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      aria-label={`Call ${profile.name} at ${profile.phone}`}
                      className="contact-row"
                    >
                      <span className="mono contact-method">
                        <PhoneIcon />
                        {pages.contact.labels.phone}
                      </span>
                      <div className="contact-value">
                        <strong>{profile.phone}</strong>
                        <small>{pages.contact.labels.phoneHint}</small>
                      </div>
                      <ArrowRightIcon />
                    </a>
                  )}

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-row"
                  >
                    <span className="mono contact-method">
                      <GitHubIcon />
                      {pages.contact.labels.github}
                    </span>
                    <div className="contact-value">
                      <strong>{pages.contact.labels.githubTitle}</strong>
                      <small>{formatHandle(profile.github)}</small>
                    </div>
                    <ExternalBoxIcon />
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-row"
                  >
                    <span className="mono contact-method">
                      <LinkedInIcon />
                      {pages.contact.labels.linkedin}
                    </span>
                    <div className="contact-value">
                      <strong>{pages.contact.labels.linkedinTitle}</strong>
                      <small>{pages.contact.labels.linkedinHint}</small>
                    </div>
                    <ExternalBoxIcon />
                  </a>

                  {profile.googleScholar && (
                    <a
                      href={profile.googleScholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-row"
                    >
                      <span className="mono contact-method">
                        {pages.contact.labels.googleScholar}
                      </span>
                      <div className="contact-value">
                        <strong>{pages.contact.labels.googleScholarText}</strong>
                      </div>
                      <ExternalBoxIcon />
                    </a>
                  )}

                  {profile.orcid && (
                    <a
                      href={profile.orcid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-row"
                    >
                      <span className="mono contact-method">
                        {pages.contact.labels.orcid}
                      </span>
                      <div className="contact-value">
                        <strong>{pages.contact.labels.orcidText}</strong>
                      </div>
                      <ExternalBoxIcon />
                    </a>
                  )}
                </div>
              </div>
            </section>

            <section className="section split">
              <div className="section-head">
                <div>
                  <p className="mono">{pages.contact.affiliationSection.eyebrow}</p>
                  <h2>{profile.location}</h2>
                </div>
              </div>
              <div className="prose">
                <p className="lead">{profile.affiliation}</p>
                <p>{profile.degree}</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
