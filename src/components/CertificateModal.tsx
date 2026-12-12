import { useEffect, useRef } from 'react';
import type { CredentialItem } from '../types';

interface CertificateModalProps {
  credential: CredentialItem | null;
  onClose: () => void;
}

export function CertificateModal({ credential, onClose }: CertificateModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!credential) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [credential, onClose]);

  if (!credential) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-title"
      className="cert-dialog-backdrop"
      onClick={onClose}
    >
      <div className="cert-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cert-head">
          <p className="mono" id="cert-title">
            {credential.title}
          </p>
          <div className="cert-head-actions">
            {credential.pdfUrl && (
              <a
                href={credential.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-pdf-link"
              >
                Open PDF
              </a>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close certificate"
              className="cert-close"
            >
              ×
            </button>
          </div>
        </div>

        {credential.imageUrl ? (
          <img
            src={credential.imageUrl}
            alt={`${credential.title} certificate`}
            loading="lazy"
          />
        ) : credential.pdfUrl ? (
          <iframe
            src={`${credential.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            title={`${credential.title} PDF certificate`}
            style={{ width: '100%', height: '75vh', border: 0 }}
          />
        ) : null}
      </div>
    </div>
  );
}
